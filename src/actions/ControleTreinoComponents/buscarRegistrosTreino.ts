"use server";

import { prisma } from "@/lib/prisma";
import { verifyLogin } from "@/actions/User/verifyLogin";

export type RegistroTreinoType = {
  id: string;
  dataTreino: Date;
  realizado: boolean;
  diaSemana: string;
  duracao?: number | null;
  observacoes?: string | null;
  intensidade?: number | null;
  gruposMuscularesFeitos?: string[];
};

export type BuscarRegistrosResponse = {
  success: boolean;
  message: string;
  data?: RegistroTreinoType[];
  errors?: { general?: string };
};

export async function buscarRegistrosTreino(
  dataInicio?: string,
  dataFim?: string
): Promise<BuscarRegistrosResponse> {
  try {
    const verification = await verifyLogin();
    if (!verification.success || !verification.data) {
      return { success: false, message: "Usuário não autenticado", errors: { general: "Faça login para continuar" } };
    }
    
    const userId = verification.data.userId;
    
    // Se não especificar datas, busca os últimos 30 dias
    const hoje = new Date();
    const inicioDefault = new Date(hoje);
    inicioDefault.setDate(hoje.getDate() - 30);
    
    const inicio = dataInicio ? new Date(dataInicio + 'T00:00:00.000Z') : inicioDefault;
    const fim = dataFim ? new Date(dataFim + 'T23:59:59.999Z') : hoje;

    const registros = await prisma.registroTreino.findMany({
      where: {
        usuarioId: userId,
        dataTreino: {
          gte: inicio,
          lte: fim,
        },
      },
      orderBy: {
        dataTreino: 'desc',
      },
      select: {
        id: true,
        dataTreino: true,
        realizado: true,
        diaSemana: true,
        duracao: true,
        observacoes: true,
        intensidade: true,
        gruposMuscularesFeitos: true,
      },
    });

    return {
      success: true,
      message: "Registros carregados com sucesso",
      data: registros,
    };
  } catch (error) {
    console.error("Erro ao buscar registros:", error);
    return {
      success: false,
      message: "Erro interno do servidor",
      errors: { general: "Ocorreu um erro inesperado. Tente novamente." },
    };
  }
}