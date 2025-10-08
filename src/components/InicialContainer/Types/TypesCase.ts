// --- tipos base ---

export type HorarioTreino = "" | "manha" | "tarde" | "noite" | "madrugada";

export type Objetivo =
  | ""
  | "hipertrofia"
  | "emagrecimento"
  | "forca"
  | "resistencia"
  | "saude";

export type ExperienciaAcademia = "" | "iniciante" | "intermediario" | "avancado";

export type QualidadeAcademia = "" | "baixa" | "media" | "alta";


export type InformacoesAdicionais = {
  restricao: string;
  lesoes: string;
  incluirCardio: boolean;
}

export type FormInformation ={
  sexo: string;
  idade: number;
  pesoAtual: number;
  alturaAtual: number;
  metaDePeso: number;
  objetivo: string;
  grupoMuscularFoco: string[];
  experienciaAcademia: string;
  qualidadeAcademia: string;
  treinoNaSemana: number;
  informacaoAdicionais: InformacoesAdicionais;
  diasSemanasTreino: string[]; 
  horarioTreino: HorarioTreino;
}

export type FormErrors = Partial<Record<keyof FormInformation | "general", string>>;

// --- props dos componentes ---

export type GetFieldError = (fieldName: keyof FormErrors) => React.ReactNode;

type CasePropsBase<TForm extends FormInformation = FormInformation> = {
  inputClasses?: string;
  getFieldError: GetFieldError;
  formInformation: TForm;
  setFormInformation: React.Dispatch<React.SetStateAction<TForm>>;
  selectClasses: string;
};

export type CaseProps<TForm extends FormInformation = FormInformation> =
  CasePropsBase<TForm>;
