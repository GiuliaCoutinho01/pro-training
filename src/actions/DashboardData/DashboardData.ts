"use server";

import { prisma } from "@/lib/prisma";
import { verifyLogin } from "@/actions/User/verifyLogin";
export type DashboardPerfil = {
  sexo: string;
  idade: number;
  pesoAtual: number;
  alturaAtual: number;  // cm
  metaDePeso: number;
  objetivo: "definicao" | "emagrecimento" | "hipertrofia" | string;
  experienciaAcademia: "iniciante" | "intermediario" | "avancado" | string;
  treinoNaSemana: number;
  incluirCardio: boolean;
  diasSemanasTreino: string[];       // <-- corrigido (primitivo)
  grupoMuscularFoco: string[];       // <-- array de strings
  qualidadeAcademia?: string | null;
  restricaoAlimentar?: string | null;
  lesoes?: string | null;
  horarioTreino?: string | null;
};

export type DashboardProjecao = {
  semana: number;
  pesoReal: number | null;
  pesoEstimado: number;
  pesoMeta: number;
};

export type DashboardComputed = {
  imc: number;
  categoriaIMC: { categoria: string; cor: string };
  intensidadeMedia: number;      // 0-100
  perdaSemanal: number;          // kg/sem
  tempoParaMetaSemanas: number;  // semanas
  dadosProgresso: DashboardProjecao[];
};

export type DashboardData = {
  usuario: { id: string; nome: string };
  perfilTreino: DashboardPerfil | null;
  computed?: DashboardComputed;
};

export type GetDashboardDataResponse = {
  success: boolean;
  message: string;
  data?: DashboardData;
  errors?: { general?: string };
};

// --- helpers de cálculo ---
function calcularIMC(peso: number, alturaCm: number): number {
  const alturaMetros = alturaCm / 100;
  return parseFloat((peso / (alturaMetros * alturaMetros)).toFixed(1));
}

function obterCategoriaIMC(imc: number): { categoria: string; cor: string } {
  if (imc < 18.5) return { categoria: "Abaixo do peso", cor: "#3B82F6" };
  if (imc < 25) return { categoria: "Peso normal", cor: "#10B981" };
  if (imc < 30) return { categoria: "Sobrepeso", cor: "#F59E0B" };
  return { categoria: "Obesidade", cor: "#EF4444" };
}

function calcularIntensidade(perfil: DashboardPerfil | null): number {
  if (!perfil) return 0;

  let intensidade = 30;

  switch (perfil.experienciaAcademia) {
    case "iniciante":
      intensidade += 20;
      break;
    case "intermediario":
      intensidade += 40;
      break;
    case "avancado":
      intensidade += 60;
      break;
  }

  intensidade += perfil.treinoNaSemana * 3;

  switch (perfil.objetivo) {
    case "hipertrofia":
      intensidade += 15;
      break;
    case "emagrecimento":
      intensidade += 10;
      break;
    case "definicao":
      intensidade += 12;
      break;
  }

  if (perfil.incluirCardio) intensidade += 8;

  return Math.min(100, Math.max(0, intensidade));
}

function calcularPerdaSemanal(perfil: DashboardPerfil | null): number {
  if (!perfil) return 0;

  let perdaSemanal = 0.3;
  if (perfil.objetivo === "emagrecimento") perdaSemanal = 0.4;
  else if (perfil.objetivo === "definicao") perdaSemanal = 0.35;
  else perdaSemanal = 0.2;

  const fatorTreino = Math.min(perfil.treinoNaSemana * 0.05, 0.15);
  perdaSemanal += fatorTreino;

  const fatorIdade = perfil.idade > 30 ? 0.9 : 1.0;
  perdaSemanal *= fatorIdade;

  if (perfil.incluirCardio) perdaSemanal += 0.05;

  return Math.min(0.5, Math.max(0.1, perdaSemanal));
}

function gerarDadosProgresso(perfil: DashboardPerfil | null): DashboardProjecao[] {
  if (!perfil) return [];
  const perdaSemanal = calcularPerdaSemanal(perfil);
  const semanas = 16;
  const dados: DashboardProjecao[] = [];

  for (let i = 0; i <= semanas; i++) {
    const fatorDesaceleracao = Math.max(0.7, 1 - i * 0.02);
    const perdaAjustada = perdaSemanal * fatorDesaceleracao;

    const pesoEstimado = Math.max(
      perfil.metaDePeso,
      perfil.pesoAtual - perdaAjustada * i
    );

    dados.push({
      semana: i,
      pesoReal: i === 0 ? perfil.pesoAtual : null,
      pesoEstimado: parseFloat(pesoEstimado.toFixed(1)),
      pesoMeta: perfil.metaDePeso,
    });
  }

  return dados;
}

function calcularTempoParaMeta(perfil: DashboardPerfil | null): number {
  if (!perfil) return 0;
  const diff = perfil.pesoAtual - perfil.metaDePeso;
  if (diff <= 0) return 0;
  const perdaSemanal = calcularPerdaSemanal(perfil);
  const semanas = Math.ceil(diff / perdaSemanal);
  return Math.min(52, semanas);
}

// --- action ---
export default async function getDashboardData(): Promise<GetDashboardDataResponse> {
  try {
    const verification = await verifyLogin();
    if (!verification.success || !verification.data) {
      return { success: false, message: "Usuário não autenticado", errors: { general: "Faça login para continuar" } };
    }
    const userId = verification.data.userId;

    const usuario = await prisma.usuario.findUnique({
      where: { id: userId },
      select: {
        id: true,
        nome: true,
        deletado: true,
        perfilTreino: {
          select: {
          id: true,
    usuarioId: true,
    sexo: true,
    idade: true,
    pesoAtual: true,
    alturaAtual: true,
    metaDePeso: true,
    objetivo: true,
    experienciaAcademia: true,
    treinoNaSemana: true,
    incluirCardio: true,
    diasSemanasTreino: true,
    grupoMuscularFoco: true,
    qualidadeAcademia: true,
    restricaoAlimentar: true,
    lesoes: true,
    horarioTreino: true,
    createdAt: true,
    updatedAt: true,
          },
        },
      },
    });

    if (!usuario || usuario.deletado) {
      return { success: false, message: "Usuário não encontrado", errors: { general: "Usuário inválido" } };
    }

    if (!usuario.perfilTreino) {
      return { success: true, message: "Sem perfil de treino", data: { usuario: { id: usuario.id, nome: usuario.nome }, perfilTreino: null } };
    }

    const p = usuario.perfilTreino;

    // validações mínimas para cálculos
    if (!(p.pesoAtual && p.alturaAtual && p.metaDePeso)) {
      return {
        success: false,
        message: "Dados do perfil incompletos",
        errors: { general: "Alguns dados essenciais estão faltando no seu perfil" },
      };
    }
    if (p.pesoAtual < 30 || p.pesoAtual > 300) {
      return { success: false, message: "Dados de peso inválidos", errors: { general: "Peso atual deve estar entre 30kg e 300kg" } };
    }
    if (p.alturaAtual < 100 || p.alturaAtual > 250) {
      return { success: false, message: "Dados de altura inválidos", errors: { general: "Altura deve estar entre 100cm e 250cm" } };
    }

    const imc = calcularIMC(p.pesoAtual, p.alturaAtual);
    const categoriaIMC = obterCategoriaIMC(imc);
    const intensidadeMedia = calcularIntensidade(p);
    const perdaSemanal = calcularPerdaSemanal(p);
    const dadosProgresso = gerarDadosProgresso(p);
    const tempoParaMetaSemanas = calcularTempoParaMeta(p);

    return {
      success: true,
      message: "Dados do dashboard carregados",
      data: {
        usuario: { id: usuario.id, nome: usuario.nome },
        perfilTreino: p,
        computed: { imc, categoriaIMC, intensidadeMedia, perdaSemanal, dadosProgresso, tempoParaMetaSemanas },
      },
    };
  } catch (error) {
    console.error("Erro ao buscar dados do dashboard:", error);
    return { success: false, message: "Erro interno do servidor", errors: { general: "Ocorreu um erro inesperado. Tente novamente." } };
  }
}
