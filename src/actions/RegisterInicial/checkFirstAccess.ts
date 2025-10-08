"use server";

import { prisma } from "@/lib/prisma";
import { verifyLogin } from "@/actions/User/verifyLogin";

export type CheckFirstAccessResponse = {
  success: boolean;
  message: string;
  hasFirstAccess?: boolean;
  user?: {
    id: string;
    nome: string | null;
    email: string;
  };
};

export default async function checkFirstAccess(): Promise<CheckFirstAccessResponse> {
  try {
    const verification = await verifyLogin();
    if (!verification.success || !verification.data) {
      return { success: false, message: "Usuário não autenticado" };
    }

    const userId = verification.data.userId;

    const usuario = await prisma.usuario.findUnique({
      where: { id: userId },
      select: {
        id: true,
        nome: true,
        email: true,
        deletado: true,
        primeiro_acesso: true,
      },
    });

    if (!usuario || usuario.deletado) {
      return { success: false, message: "Usuário inválido" };
    }

    return {
      success: true,
      message: "Verificação concluída",
      hasFirstAccess: !!usuario.primeiro_acesso,
      user: { id: usuario.id, nome: usuario.nome ?? null, email: usuario.email },
    };
  } catch (err) {
    console.error("Erro ao checar primeiro acesso:", err);
    return { success: false, message: "Erro ao checar permissões" };
  }
}
