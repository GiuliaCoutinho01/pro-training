"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import type { Prisma } from "@prisma/client";
import { isPasswordValid, validatePassword } from "./validatePassword";

// Melhor: definir um schema de entrada como objeto (evita ordem errada de params)
export type RegisterInput = {
  nome: string;
  email: string;
  senha: string;
  confirmarSenha: string;
};

// Tipo de retorno
export type RegisterResponse = {
  success: boolean;
  message: string;
  user?: {
    id: string;
    nome: string;
    email: string;
    status: boolean;
  };
  errors?: {
    nome?: string;
    email?: string;
    senha?: string;
    confirmarSenha?: string;
    general?: string;
  };
};

// (Opcional) um helper para o select tipado
const usuarioPublicSelect = {
  id: true,
  nome: true,
  email: true,
  status: true,
} satisfies Prisma.UsuarioSelect;

export default async function registerUser(
  nome: string,
  email: string,
  senha: string,
  confirmarSenha: string
): Promise<RegisterResponse> {
  try {
    // ---- Validações básicas
    const errors: RegisterResponse["errors"] = {};

    if (!nome || nome.trim().length < 2) {
      errors.nome = "Nome deve ter pelo menos 2 caracteres";
    }

    if (!email) {
      errors.email = "Email é obrigatório";
    }

    if (!senha) {
      errors.senha = "Senha é obrigatória";
    }

    if (!confirmarSenha) {
      errors.confirmarSenha = "Confirmação de senha é obrigatória";
    }

    if (errors.nome || errors.email || errors.senha || errors.confirmarSenha) {
      return { success: false, message: "Campos obrigatórios não preenchidos", errors };
    }
  if (!isPasswordValid(senha)) {
    await validatePassword(senha);
    return {
      success: false,
      message: "Senha muito fraca",
      errors: {
        senha: "A senha deve ter no mínimo 8 caracteres, incluindo letras maiúsculas, minúsculas, números e símbolos."
      }
    };
  }
  
    // ---- Formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return {
        success: false,
        message: "Formato de email inválido",
        errors: { email: "Digite um email válido" },
      };
    }

    // ---- Regras de senha
    if (senha.length < 6) {
      errors.senha = "Senha deve ter pelo menos 6 caracteres";
    }
    if (senha !== confirmarSenha) {
      errors.confirmarSenha = "Senhas não coincidem";
    }
    if (errors.senha || errors.confirmarSenha) {
      return { success: false, message: "Dados inválidos", errors };
    }

    // ---- Verifica se já existe email (usa campo único)
    const existing = await prisma.usuario.findUnique({
      where: { email: email.toLowerCase().trim() },
      select: { id: true, deletado: true },
    });

    if (existing && !existing.deletado) {
      return {
        success: false,
        message: "Email já está em uso",
        errors: { email: "Este email já está cadastrado" },
      };
    }


    const hashedPassword = await bcrypt.hash(senha, 12);

    const novoUsuario = await prisma.usuario.create({
      data: {
        nome: nome.trim(),
        email: email.toLowerCase().trim(),
        senha: hashedPassword,
        status: false,
        auth2F: false,
        deletado: false,
    
      },
      select: usuarioPublicSelect,
    });

    return {
      success: true,
      message: "Conta criada com sucesso! Verifique seu email para ativar a conta.",
      user: novoUsuario,
    };
  } catch (error: unknown) {
    console.error("Erro no registro:", error);

    // Tipagem leve do erro do Prisma
    const e = error as { code?: string; meta?: any };
    if (e?.code === "P2002" && e?.meta?.target?.includes("email")) {
      return {
        success: false,
        message: "Email já está em uso",
        errors: { email: "Este email já está cadastrado" },
      };
    }

    return {
      success: false,
      message: "Erro interno do servidor",
      errors: { general: "Ocorreu um erro inesperado. Tente novamente." },
    };
  }
  // IMPORTANTE: não desconectar aqui; usamos singleton em lib/prisma.ts
}
