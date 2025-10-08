"use server";

import { prisma } from "@/lib/prisma";
import { verifyLogin } from "@/actions/User/verifyLogin";

// O shape bate com o seu estado `formInformation`
export type PerfilTreinoInput = {
  sexo: string;
  idade: number;
  pesoAtual: number;
  alturaAtual: number;
  metaDePeso: number;
  objetivo: string;
  grupoMuscularFoco: string[];
  experienciaAcademia: string;
  qualidadeAcademia?: string;
  treinoNaSemana: number;
  informacaoAdicionais: {
    restricao: string;
    lesoes: string;
    incluirCardio: boolean;
  };
  diasSemanasTreino: string[];
  horarioTreino: string;
};

export type ValidationErrors = {
  [key: string]: string | undefined;
  general?: string;
};

export type SaveProfileResponse = {
  success: boolean;
  message: string;
  data?: { id: string; userId: string };
  errors?: ValidationErrors;
};

// --------- Validação básica (coerente com seu modelo) ----------
function validateFormData(data: PerfilTreinoInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.sexo || !["masculino", "feminino"].includes(data.sexo))
    errors.sexo = "Sexo deve ser 'masculino' ou 'feminino'";

  if (!Number.isFinite(data.idade) || data.idade < 10 || data.idade > 120)
    errors.idade = "Idade deve estar entre 10 e 120 anos";

  if (!Number.isFinite(data.pesoAtual) || data.pesoAtual < 30 || data.pesoAtual > 300)
    errors.pesoAtual = "Peso atual deve estar entre 30kg e 300kg";

  if (!Number.isFinite(data.alturaAtual) || data.alturaAtual < 100 || data.alturaAtual > 250)
    errors.alturaAtual = "Altura deve estar entre 100cm e 250cm";

  if (!Number.isFinite(data.metaDePeso) || data.metaDePeso < 30 || data.metaDePeso > 300)
    errors.metaDePeso = "Meta de peso deve estar entre 30kg e 300kg";

  const objetivosValidos = ["definicao", "emagrecimento", "hipertrofia"];
  if (!data.objetivo || !objetivosValidos.includes(data.objetivo))
    errors.objetivo = "Objetivo inválido";

  const experienciasValidas = ["iniciante", "intermediario", "avancado"];
  if (!data.experienciaAcademia || !experienciasValidas.includes(data.experienciaAcademia))
    errors.experienciaAcademia = "Experiência inválida";

  const horariosValidos = ["manha", "tarde", "noite", "madrugada"];
  if (!data.horarioTreino || !horariosValidos.includes(data.horarioTreino))
    errors.horarioTreino = "Horário inválido";

  if (!Number.isFinite(data.treinoNaSemana) || data.treinoNaSemana < 1 || data.treinoNaSemana > 7)
    errors.treinoNaSemana = "Treinos por semana deve ser entre 1 e 7";

  return errors;
}

// --------- Server Action ----------
export default async function savePerfilTreino(formData: PerfilTreinoInput): Promise<SaveProfileResponse> {
  try {
    // Autenticação
    const verification = await verifyLogin();
    if (!verification.success || !verification.data) {
      return { success: false, message: "Usuário não autenticado", errors: { general: "Faça login para continuar" } };
    }
    const userId = verification.data.userId;

    // Validação
    const errors = validateFormData(formData);
    if (Object.keys(errors).length > 0) {
      return { success: false, message: "Dados inválidos", errors };
    }

    // Checar usuário
    const usuario = await prisma.usuario.findUnique({
      where: { id: userId },
      select: { id: true, deletado: true, primeiro_acesso: true },
    });

    if (!usuario || usuario.deletado) {
      return { success: false, message: "Usuário não encontrado", errors: { general: "Usuário inválido" } };
    }

    // Preparar payload coerente com o model Prisma
    const payload = {
      sexo: formData.sexo,
      idade: formData.idade,
      pesoAtual: formData.pesoAtual,
      alturaAtual: formData.alturaAtual,
      metaDePeso: formData.metaDePeso,
      objetivo: formData.objetivo,
      grupoMuscularFoco: (formData.grupoMuscularFoco ?? []).map(s => s.trim()).filter(Boolean),
      experienciaAcademia: formData.experienciaAcademia,
      qualidadeAcademia: formData.qualidadeAcademia?.trim() || null,
      treinoNaSemana: formData.treinoNaSemana,
      restricaoAlimentar: formData.informacaoAdicionais?.restricao?.trim() || null,
      lesoes: formData.informacaoAdicionais?.lesoes?.trim() || null,
      incluirCardio: !!formData.informacaoAdicionais?.incluirCardio,
      diasSemanasTreino: (formData.diasSemanasTreino ?? []).map(s => s.trim()).filter(Boolean),
      horarioTreino: formData.horarioTreino,
    };

    // Upsert (usuarioId é único no model, então é perfeito para upsert)
    const perfil = await prisma.perfilTreino.upsert({
      where: { usuarioId: userId },
      update: payload,
      create: { usuarioId: userId, ...payload },
      select: { id: true },
    });

    // Se era primeiro acesso, marcar como concluído
    if (usuario.primeiro_acesso) {
      await prisma.usuario.update({
        where: { id: userId },
        data: { primeiro_acesso: false },
      });
    }

    return {
      success: true,
      message: "Perfil salvo com sucesso",
      data: { id: perfil.id, userId },
    };
  } catch (error) {
    console.error("Erro ao salvar perfil:", error);
    return { success: false, message: "Erro interno do servidor", errors: { general: "Ocorreu um erro inesperado. Tente novamente." } };
  }
}
