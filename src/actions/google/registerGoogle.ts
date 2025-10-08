"use server";

import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

const usuarioPublicSelect = {
  id: true,
  nome: true,
  email: true,
  status: true,
  auth2F: true,
  createdAt: true,
  updatedAt: true,
  deletado: true,
} satisfies Prisma.UsuarioSelect;

export default async function LoginGoogle(email: string, nome: string) {
  try {
    const normalizedEmail = email.toLowerCase().trim();
    const normalizedNome = nome.trim();

    const usuarioExistente = await prisma.usuario.findUnique({
      where: { email: normalizedEmail },
      select: usuarioPublicSelect,
    });

    if (usuarioExistente) {
      if (usuarioExistente.deletado) {
        return {
          success: false,
          error: "Conta foi desativada",
        };
      }

      return {
        success: true,
        usuario: usuarioExistente,
        isNewUser: false,
      };
    }

    const novoUsuario = await prisma.usuario.create({
      data: {
        nome: normalizedNome,
        email: normalizedEmail,
        status: true,
        auth2F: false,
        deletado: false,
        senha: `GOOGLE_AUTH_${crypto.randomUUID()}`,
      },
      select: usuarioPublicSelect,
    });

    return {
      success: true,
      usuario: novoUsuario,
      isNewUser: true,
    };
  } catch (error) {
    console.error("Erro ao processar login Google:", error);

    if (error instanceof Error && error.message.includes("Unique constraint")) {
      return {
        success: false,
        error: "Email já está em uso",
      };
    }

    return {
      success: false,
      error: "Erro interno do servidor. Tente novamente.",
    };
  }
}
