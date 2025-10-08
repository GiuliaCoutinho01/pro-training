"use server";

import { prisma } from "@/lib/prisma";
import { verifyLogin } from "@/actions/User/verifyLogin";

export type RegistrarTreinoData = {
  dataTreino: string; // YYYY-MM-DD format
  realizado: boolean;
  diaSemana: string;
  duracao?: number;
  observacoes?: string;
  intensidade?: number;
  gruposMuscularesFeitos?: string[];
};

export type RegistrarTreinoResponse = {
  success: boolean;
  message: string;
  data?: any;
  errors?: { general?: string };
};

export async function registrarTreino(data: RegistrarTreinoData): Promise<RegistrarTreinoResponse> {
  try {
    const verification = await verifyLogin();
    if (!verification.success || !verification.data) {
      return { success: false, message: "Usuário não autenticado", errors: { general: "Faça login para continuar" } };
    }
    
    const userId = verification.data.userId;
    const dataFormatada = new Date(data.dataTreino + 'T00:00:00.000Z');

    const registro = await prisma.registroTreino.upsert({
      where: {
        usuarioId_dataTreino: {
          usuarioId: userId,
          dataTreino: dataFormatada,
        },
      },
      update: {
        realizado: data.realizado,
        diaSemana: data.diaSemana,
        duracao: data.duracao,
        observacoes: data.observacoes,
        intensidade: data.intensidade,
        gruposMuscularesFeitos: data.gruposMuscularesFeitos || [],
        updatedAt: new Date(),
      },
      create: {
        usuarioId: userId,
        dataTreino: dataFormatada,
        realizado: data.realizado,
        diaSemana: data.diaSemana,
        duracao: data.duracao,
        observacoes: data.observacoes,
        intensidade: data.intensidade,
        gruposMuscularesFeitos: data.gruposMuscularesFeitos || [],
      },
    });

    return {
      success: true,
      message: data.realizado ? "Treino registrado com sucesso!" : "Treino desmarcado",
      data: registro,
    };
  } catch (error) {
    console.error("Erro ao registrar treino:", error);
    return {
      success: false,
      message: "Erro interno do servidor",
      errors: { general: "Ocorreu um erro inesperado. Tente novamente." },
    };
  }
}