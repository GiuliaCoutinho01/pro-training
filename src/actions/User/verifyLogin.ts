"use server";

import { PrismaClient } from "@prisma/client";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "sua-chave-secreta-aqui";

type VerifyLoginResponse = {
  success: boolean;
  data?: {
    userId: string;
    nome: string;
    email: string;
    tokenExpiresAt: Date;
    tokenCreatedAt: Date;
    auth2F: boolean;
    status: boolean;
  };
  error?: string;
};

export async function verifyLogin(
  userId?: string
): Promise<VerifyLoginResponse> {
  try {
    const cookieStore = await cookies();
    const cookieToken = cookieStore.get("auth-token")?.value;

    if (!cookieToken) {
      return { success: false, error: "Token de autenticação não encontrado" };
    }

    let decoded: any;
    try {
      decoded = jwt.verify(cookieToken, JWT_SECRET, { ignoreExpiration: true });
    } catch {
      cookieStore.delete("auth-token");
      return { success: false, error: "Token inválido" };
    }

    const userIdToVerify = userId || decoded?.userId;
    if (!userIdToVerify) {
      cookieStore.delete("auth-token");
      return { success: false, error: "ID do usuário não fornecido" };
    }

    const usuario = await prisma.usuario.findFirst({
      where: { id: userIdToVerify, deletado: false },
      select: {
        id: true,
        nome: true,
        email: true,
        status: true,
        auth2F: true,
        tokenLogin: true,
        tokenLoginCreatedAt: true,
        tokenLoginExpiresAt: true,
      },
    });

    if (!usuario) {
      cookieStore.delete("auth-token");
      return {
        success: false,
        error: "Usuário não encontrado ou conta desativada",
      };
    }

    if (usuario.tokenLogin !== cookieToken) {
      cookieStore.delete("auth-token");
      return { success: false, error: "Token não autorizado" };
    }

    const ONE_HOUR_MS = 60 * 60 * 1000;
    const now = new Date();

    const createdAt =
      usuario.tokenLoginCreatedAt ??
      (decoded?.iat ? new Date(decoded.iat * 1000) : undefined);

    const dbExpiresAt =
      usuario.tokenLoginExpiresAt ??
      (createdAt ? new Date(createdAt.getTime() + ONE_HOUR_MS) : undefined);

    if (!createdAt || !dbExpiresAt) {
      cookieStore.delete("auth-token");
      await prisma.usuario.update({
        where: { id: usuario.id },
        data: {
          tokenLogin: null,
          tokenLoginCreatedAt: null,
          tokenLoginExpiresAt: null,
        },
      });
      return { success: false, error: "Sessão inválida" };
    }

    const hardExpiry = new Date(createdAt.getTime() + ONE_HOUR_MS);
    const finalExpiry = new Date(
      Math.min(hardExpiry.getTime(), dbExpiresAt.getTime())
    );

    if (finalExpiry <= now) {
      cookieStore.delete("auth-token");
      await prisma.usuario.update({
        where: { id: usuario.id },
        data: {
          tokenLogin: null,
          tokenLoginCreatedAt: null,
          tokenLoginExpiresAt: null,
        },
      });
      return { success: false, error: "Token expirado" };
    }

    return {
      success: true,
      data: {
        userId: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        tokenCreatedAt: createdAt,
        tokenExpiresAt: finalExpiry,
        auth2F: usuario.auth2F,
        status: usuario.status,
      },
    };
  } catch (err) {
    console.error("Erro ao verificar login:", err);
    return { success: false, error: "Erro interno ao verificar login" };
  } finally {
    await prisma.$disconnect();
  }
}
