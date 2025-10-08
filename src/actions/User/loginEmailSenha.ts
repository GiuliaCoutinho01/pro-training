"use server";

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import sendMail from "../Email/sendMailAuth";

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "sua-chave-secreta-aqui";

type LoginResponse = {
  success: boolean;
  message: string;
  requiresTwoFA?: boolean;
  user?: {
    id: string;
    nome: string;
    email: string;
    status: boolean;
    auth2F: boolean;
    bloqueadoAte: Date;
    tentativaSenha: number;
  };
  errors?: {
    email?: string;
    senha?: string;
    general?: string;
  };
};

type CompleteTwoFAResponse = {
  success: boolean;
  message: string;
  user?: {
    id: string;
    nome: string;
    email: string;
    status: boolean;
    auth2F: boolean;
  };
  errors?: {
    code?: string;
    general?: string;
  };
};

export default async function loginEmailSenha(
  email: string,
  senha: string
): Promise<LoginResponse> {
  try {
    if (!email || !senha) {
      return {
        success: false,
        message: "Email e senha são obrigatórios",
        errors: {
          email: !email ? "Email é obrigatório" : undefined,
          senha: !senha ? "Senha é obrigatória" : undefined,
        },
      };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return {
        success: false,
        message: "Formato de email inválido",
        errors: {
          email: "Digite um email válido",
        },
      };
    }

    const usuario = await prisma.usuario.findUnique({
      where: {
        email: email.toLowerCase().trim(),
      },
      select: {
        id: true,
        nome: true,
        email: true,
        senha: true,
        status: true,
        auth2F: true,
        deletado: true,
        bloqueadoAte: true,
        tentativaSenha: true,
      },
    });

    if (!usuario) {
      return {
        success: false,
        message: "Credenciais inválidas",
        errors: {
          general: "Email ou senha incorretos",
        },
      };
    }

    if (usuario.deletado) {
      return {
        success: false,
        message: "Conta desativada",
        errors: {
          general: "Esta conta foi desativada. Entre em contato com o suporte.",
        },
      };
    }

    const agora = new Date();
    if (usuario.bloqueadoAte && usuario.bloqueadoAte > agora) {
      const tempoRestante = Math.ceil(
        (usuario.bloqueadoAte.getTime() - agora.getTime()) / (1000 * 60)
      );
      return {
        success: false,
        message: `Conta bloqueada temporariamente. Tente novamente em ${tempoRestante} minutos.`,
        errors: {
          general: `Muitas tentativas incorretas. Bloqueado por mais ${tempoRestante} minutos.`,
        },
      };
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senha);

    if (!senhaValida) {
      const novasTentativas = usuario.tentativaSenha + 1;
      let bloqueadoAte = null;

      if (novasTentativas >= 4) {
        bloqueadoAte = new Date(agora.getTime() + 60 * 60 * 1000);
      }

      await prisma.usuario.update({
        where: {
          id: usuario.id,
        },
        data: {
          tentativaSenha: novasTentativas,
          bloqueadoAte: bloqueadoAte,
          updatedAt: agora,
        },
      });

      if (bloqueadoAte) {
        return {
          success: false,
          message: "Muitas tentativas incorretas. Conta bloqueada por 1 hora.",
          errors: {
            general:
              "Excedeu o limite de tentativas. Sua conta foi bloqueada temporariamente por 1 hora.",
          },
        };
      } else {
        const tentativasRestantes = 4 - novasTentativas;
        return {
          success: false,
          message: "Credenciais inválidas",
          errors: {
            general: `Email ou senha incorretos. ${tentativasRestantes} tentativa(s) restante(s).`,
          },
        };
      }
    }

    await prisma.usuario.update({
      where: {
        id: usuario.id,
      },
      data: {
        tentativaSenha: 0,
        bloqueadoAte: null,
        updatedAt: agora,
      },
    });

    const codeResult = await generateAuthCode(usuario.email, 5);

    if (!codeResult.success) {
      return {
        success: false,
        message: "Erro ao gerar código de verificação",
        errors: {
          general: "Erro interno. Tente novamente.",
        },
      };
    }
    const code = String(codeResult.data?.code);
    await sendMail(usuario.email, code);

    const { senha: _, ...usuarioSemSenha } = usuario;

    return {
      success: true,
      message: "Código de verificação enviado. Verifique seu email.",
      requiresTwoFA: true,
      user: {
        id: usuarioSemSenha.id,
        nome: usuarioSemSenha.nome,
        email: usuarioSemSenha.email,
        status: usuarioSemSenha.status,
        auth2F: usuarioSemSenha.auth2F,
        bloqueadoAte: usuarioSemSenha.bloqueadoAte!,
        tentativaSenha: usuarioSemSenha.tentativaSenha,
      },
    };
  } catch (error) {
    console.error("Erro no login:", error);

    return {
      success: false,
      message: "Erro interno do servidor",
      errors: {
        general: "Ocorreu um erro inesperado. Tente novamente.",
      },
    };
  } finally {
    await prisma.$disconnect();
  }
}

export async function completeTwoFactorAuth(
  email: string,
  code: string
): Promise<CompleteTwoFAResponse> {
  try {
    if (!email || !code) {
      return {
        success: false,
        message: "Email e código são obrigatórios",
        errors: {
          code: !code ? "Código é obrigatório" : undefined,
        },
      };
    }

    const verificationResult = await verifyAuthCode(email, code);

    if (!verificationResult.success) {
      return {
        success: false,
        message: verificationResult.error || "Código inválido",
        errors: {
          code: "Código de verificação inválido ou expirado",
        },
      };
    }

    const userId = verificationResult.data?.id;
    if (!userId) {
      return {
        success: false,
        message: "Erro ao processar autenticação",
        errors: {
          general: "Dados do usuário não encontrados",
        },
      };
    }

    const tokenResult = await generateLoginToken(userId);

    if (!tokenResult.success) {
      return {
        success: false,
        message: "Erro ao processar login",
        errors: {
          general: "Erro interno ao processar autenticação. Tente novamente.",
        },
      };
    }

    await setLoginCookie(tokenResult.token!);

    const usuario = await prisma.usuario.update({
      where: { id: userId },
      data: {
        auth2F: true,
        updatedAt: new Date(),
      },
      select: {
        id: true,
        nome: true,
        email: true,
        status: true,
        auth2F: true,
      },
    });

    return {
      success: true,
      message: "Login realizado com sucesso",
      user: usuario,
    };
  } catch (error) {
    console.error("Erro na autenticação 2FA:", error);

    return {
      success: false,
      message: "Erro interno do servidor",
      errors: {
        general: "Ocorreu um erro inesperado. Tente novamente.",
      },
    };
  } finally {
    await prisma.$disconnect();
  }
}

async function generateLoginToken(
  userId: string
): Promise<{ success: boolean; token?: string; error?: string }> {
  try {
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    const payload = {
      userId,
      iat: Math.floor(now.getTime() / 1000),
      exp: Math.floor(expiresAt.getTime() / 1000),
    };

    const token = jwt.sign(payload, JWT_SECRET);

    await prisma.usuario.update({
      where: { id: userId },
      data: {
        tokenLogin: token,
        tokenLoginCreatedAt: now,
        tokenLoginExpiresAt: expiresAt,
        updatedAt: new Date(),
      },
    });

    return { success: true, token };
  } catch (error) {
    console.error("Erro ao gerar token de login:", error);
    return { success: false, error: "Erro ao gerar token de login" };
  }
}

async function setLoginCookie(token: string) {
  const cookieStore = await cookies();

  cookieStore.set("auth-token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60,
  });
}

async function generateAuthCode(email: string, expirationMinutes: number = 5) {
  try {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + expirationMinutes);

    const usuario = await prisma.usuario.update({
      where: { email: email.toLowerCase().trim() },
      data: {
        resetToken: code,
        resetTokenExpiresAt: expiresAt,
        resetTokenRequestedAt: new Date(),
      },
    });

    return {
      success: true,
      data: { code, expiresAt, email: usuario.email },
    };
  } catch (error) {
    console.error("Erro ao gerar código de autenticação:", error);
    return { success: false, error: "Erro ao gerar código de autenticação" };
  }
}

async function verifyAuthCode(email: string, code: string) {
  try {
    const usuario = await prisma.usuario.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (!usuario) {
      return { success: false, error: "Usuário não encontrado" };
    }

    if (!usuario.resetToken) {
      return {
        success: false,
        error: "Nenhum código de verificação ativo encontrado",
      };
    }

    if (
      !usuario.resetTokenExpiresAt ||
      usuario.resetTokenExpiresAt < new Date()
    ) {
      await clearAuthCode(email);
      return {
        success: false,
        error: "Código de verificação expirado. Solicite um novo código.",
      };
    }

    if (usuario.resetToken !== code) {
      return { success: false, error: "Código de verificação inválido" };
    }

    await clearAuthCode(email);

    return {
      success: true,
      data: {
        id: usuario.id,
        email: usuario.email,
        nome: usuario.nome,
        auth2F: usuario.auth2F,
      },
    };
  } catch (error) {
    console.error("Erro ao verificar código de autenticação:", error);
    return { success: false, error: "Erro interno do servidor" };
  }
}

async function clearAuthCode(email: string) {
  try {
    await prisma.usuario.update({
      where: { email: email.toLowerCase().trim() },
      data: {
        resetToken: null,
        resetTokenExpiresAt: null,
        resetTokenRequestedAt: null,
      },
    });

    return {
      success: true,
      message: "Código de autenticação removido com sucesso",
    };
  } catch (error) {
    console.error("Erro ao limpar código de autenticação:", error);
    return { success: false, error: "Erro ao limpar código de autenticação" };
  }
}

export async function logout(userId?: string) {
  try {
    const cookieStore = await cookies();

    if (userId) {
      await prisma.usuario.update({
        where: { id: userId },
        data: {
          tokenLogin: null,
          tokenLoginCreatedAt: null,
          tokenLoginExpiresAt: null,
          auth2F: false,
          updatedAt: new Date(),
        },
      });
    }

    cookieStore.delete("auth-token");

    return {
      success: true,
      message: "Logout realizado com sucesso",
    };
  } catch (error) {
    console.error("Erro ao fazer logout:", error);
    return {
      success: false,
      error: "Erro ao fazer logout",
    };
  } finally {
    await prisma.$disconnect();
  }
}

export async function cleanExpiredTokens() {
  try {
    const now = new Date();

    const result = await prisma.usuario.updateMany({
      where: {
        tokenLoginExpiresAt: { lt: now },
      },
      data: {
        tokenLogin: null,
        tokenLoginCreatedAt: null,
        tokenLoginExpiresAt: null,
        auth2F: false,
        updatedAt: now,
      },
    });


    return {
      success: true,
      clearedCount: result.count,
    };
  } catch (error) {
    console.error("Erro ao limpar tokens expirados:", error);
    return {
      success: false,
      error: "Erro ao limpar tokens expirados",
    };
  } finally {
    await prisma.$disconnect();
  }
}
