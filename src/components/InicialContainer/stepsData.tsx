export const steps = [
 {
  step: 1,
  title: "Vamos conhecer você",
  Subtitles: "Conte-nos um pouco sobre você",
  fields: [
    {
      type: "checkbox",
      label: "Sexo",
      name: "sexo",
      options: [
        { label: "Masculino", value: "masculino" },
        { label: "Feminino", value: "feminino" },
      ],
    },
    {
      label: "Idade",
      name: "idade",
      type: "number",
      placeholder: "25",
    },
    {
      label: "Peso (kg)",
      name: "peso",
      type: "number",
      placeholder: "70",
    },
    {
      label: "Altura (cm)",
      name: "altura",
      type: "number",
      placeholder: "175",
    },
    {
      label: "Meta de peso (kg)",
      name: "metaPeso",
      type: "number",
      placeholder: "75",
    },
  ],
},

  {
    step: 2,
    title: "Seus objetivos",
    Subtitles: "O que você deseja alcançar?",
    fields: [
      {
        type: "radio",
        label: "Objetivo principal",
        name: "objetivo",
        options: [
          { label: "Definição muscular", value: "definicao" },
          { label: "Emagrecimento", value: "emagrecimento" },
          { label: "Hipertrofia", value: "hipertrofia" },
        ],
      },
      {
        type: "select",
        label: "Grupo muscular de foco",
        name: "grupoMuscular",
        placeholder: "Selecione um grupo",
        options: [
          { label: "Peito", value: "peito" },
          { label: "Costas", value: "costas" },
          { label: "Pernas", value: "pernas" },
          { label: "Braços", value: "bracos" },
          { label: "Ombros", value: "ombros" },
          { label: "Core/Abdômen", value: "core" },
          { label: "Corpo todo", value: "corpoTodo" },
        ],
      },
    ],
  },
  {
  step: 3,
  title: "Sua experiência",
  Subtitles: "Nos conte sobre seu histórico",
  fields: [
    {
      type: "radio",
      label: "Nível de experiência",
      name: "nivelExperiencia",
      options: [
        { label: "Iniciante (0-6 meses)", value: "iniciante" },
        { label: "Intermediário (6-24 meses)", value: "intermediario" },
        { label: "Avançado (2+ anos)", value: "avancado" },
      ],
    },
    {
      type: "radio",
      label: "Local de treino",
      name: "localTreino",
      options: [
        { label: "Academia básica", value: "academiaBasica" },
        { label: "Academia premium", value: "academiaPremium" },
        { label: "Ao ar livre", value: "arLivre" },
        { label: "Em casa", value: "emCasa" },
      ],
    },
    {
      type: "select",
      label: "Frequência semanal",
      name: "frequenciaSemanal",
      placeholder: "Quantas vezes por semana?",
      options: [
        { label: "2 vezes", value: "2" },
        { label: "3 vezes", value: "3" },
        { label: "4 vezes", value: "4" },
        { label: "5 vezes", value: "5" },
        { label: "6 vezes", value: "6" },
        { label: "Todos os dias", value: "todos" },
      ],
    },
  ],
},
{
  step: 4,
  title: "Preferências e restrições",
  Subtitles: "Ajude-nos a personalizar seu treino",
  fields: [
    {
      type: "text",
      label: "Restrições alimentares ou alergias",
      name: "restricoesAlimentares",
      placeholder: "Ex: lactose, glúten, vegetariano...",
    },
    {
      type: "checkbox",
      label: "Desejo incluir exercícios de cardio",
      name: "incluirCardio",
    },
    {
      type: "text",
      label: "Lesões ou condições físicas",
      name: "lesoes",
      placeholder: "Ex: dor no joelho, problemas nas costas...",
    },
    {
      type: "text",
      label: "Preferências de exercício",
      name: "preferenciasExercicio",
      placeholder: "Ex: evitar agachamentos, preferir máquinas...",
    },
  ],
},

{
  step: 5,
  title: "Cronograma de treino",
  Subtitles: "Quando você pode treinar?",
  fields: [
    {
      type: "checkbox",
      label: "Dias da semana",
      name: "diasSemana",
      options: [
        { label: "Segunda", value: "segunda" },
        { label: "Terça", value: "terca" },
        { label: "Quarta", value: "quarta" },
        { label: "Quinta", value: "quinta" },
        { label: "Sexta", value: "sexta" },
        { label: "Sábado", value: "sabado" },
        { label: "Domingo", value: "domingo" },
      ],
    },
    {
      type: "select",
      label: "Horário preferido",
      name: "horarioPreferido",
      placeholder: "Quando você prefere treinar?",
      options: [
        { label: "Manhã (6h-12h)", value: "manha" },
        { label: "Tarde (12h-18h)", value: "tarde" },
        { label: "Noite (18h-22h)", value: "noite" },
        { label: "Madrugada (22h-6h)", value: "madrugada" },
      ],
    },
  ],
}


];
