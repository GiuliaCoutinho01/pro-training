export type PerfilTreino = {
  sexo?: string;
  idade?: string | number;
  pesoAtual?: string | number;
  alturaAtual?: string | number;
  metaDePeso?: string | number;

  objetivo?: string;
  grupoMuscularFoco?: string[];
  experienciaAcademia?: string;
  qualidadeAcademia?: string;
  treinoNaSemana?: string | number;

  restricaoAlimentar?: string;
  lesoes?: string;
  incluirCardio?: boolean;

  diasSemanasTreino?: string[];
  horarioTreino?: string;
};