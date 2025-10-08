"use client";

import getDashboardData from "@/actions/DashboardData/DashboardData";
import savePerfilTreino, { ValidationErrors } from "@/actions/RegisterInicial/savePerfilTreino";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Form } from "@/UI/Form";
import PrimaryTitle from "@/UI/Form/PrimaryTitle";
import { redirect } from "next/navigation";

export default function AtualizarMetaClient() {
  const [formData, setFormData] = useState({
    // Dados básicos
    sexo: "",
    idade: "",
    pesoAtual: "",
    alturaAtual: "",
    metaDePeso: "",

    // Objetivos e experiência
    objetivo: "",
    grupoMuscularFoco: [] as string[],
    experienciaAcademia: "",
    qualidadeAcademia: "",
    treinoNaSemana: "",

    // Informações adicionais
    restricaoAlimentar: "",
    lesoes: "",
    incluirCardio: false,

    // Cronograma
    diasSemanasTreino: [] as string[],
    horarioTreino: "",
  });

  const [loading, setLoading] = useState(false);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    async function loadProfile() {
      try {
        setIsLoadingProfile(true);
        const response = await getDashboardData();

        if (response?.success && response?.data?.perfilTreino) {
          const p = response.data.perfilTreino;

          setFormData((prev) => ({
            ...prev,
            sexo: p.sexo ?? prev.sexo,
            idade:
              p.idade !== undefined && p.idade !== null
                ? String(p.idade)
                : prev.idade,
            pesoAtual:
              p.pesoAtual !== undefined && p.pesoAtual !== null
                ? String(p.pesoAtual)
                : prev.pesoAtual,
            alturaAtual:
              p.alturaAtual !== undefined && p.alturaAtual !== null
                ? String(p.alturaAtual)
                : prev.alturaAtual,
            metaDePeso:
              p.metaDePeso !== undefined && p.metaDePeso !== null
                ? String(p.metaDePeso)
                : prev.metaDePeso,

            objetivo: p.objetivo ?? prev.objetivo,
            grupoMuscularFoco: Array.isArray(p.grupoMuscularFoco)
              ? p.grupoMuscularFoco
              : prev.grupoMuscularFoco,
            experienciaAcademia: p.experienciaAcademia ?? prev.experienciaAcademia,
            qualidadeAcademia: p.qualidadeAcademia ?? prev.qualidadeAcademia,
            treinoNaSemana:
              p.treinoNaSemana !== undefined && p.treinoNaSemana !== null
                ? String(p.treinoNaSemana)
                : prev.treinoNaSemana,

            restricaoAlimentar: p.restricaoAlimentar ?? prev.restricaoAlimentar,
            lesoes: p.lesoes ?? prev.lesoes,
            incluirCardio:
              typeof p.incluirCardio === "boolean"
                ? p.incluirCardio
                : prev.incluirCardio,

            diasSemanasTreino: Array.isArray(p.diasSemanasTreino)
              ? p.diasSemanasTreino
              : prev.diasSemanasTreino,
            horarioTreino: p.horarioTreino ?? prev.horarioTreino,
          }));

          toast.success("Perfil carregado com sucesso!");
        } else if (response?.success) {
          toast.info("Nenhum perfil de treino encontrado. Preencha os dados abaixo.");
        } else {
          toast.error(response?.message || "Erro ao carregar dados do perfil");
        }
      } catch (error) {
        console.error("Erro ao carregar perfil:", error);
        toast.error("Erro ao carregar dados do perfil");
      } finally {
        setIsLoadingProfile(false);
      }
    }

    loadProfile();
  }, []);

  const validateField = (name: string, value: any) => {
    const newErrors = { ...errors };

    switch (name) {
      case "idade": {
        const idade = parseInt(value);
        if (!value || isNaN(idade) || idade < 10 || idade > 120) {
          newErrors.idade = "Idade deve estar entre 10 e 120 anos";
        } else delete newErrors.idade;
        break;
      }
      case "pesoAtual": {
        const peso = parseFloat(value);
        if (!value || isNaN(peso) || peso < 30 || peso > 300) {
          newErrors.pesoAtual = "Peso deve estar entre 30kg e 300kg";
        } else delete newErrors.pesoAtual;
        break;
      }
      case "alturaAtual": {
        const altura = parseInt(value);
        if (!value || isNaN(altura) || altura < 100 || altura > 250) {
          newErrors.alturaAtual = "Altura deve estar entre 100cm e 250cm";
        } else delete newErrors.alturaAtual;
        break;
      }
      case "metaDePeso": {
        const meta = parseFloat(value);
        if (!value || isNaN(meta) || meta < 30 || meta > 300) {
          newErrors.metaDePeso = "Meta de peso deve estar entre 30kg e 300kg";
        } else delete newErrors.metaDePeso;
        break;
      }
      case "sexo":
        if (!value) newErrors.sexo = "Selecione seu sexo";
        else delete newErrors.sexo;
        break;
      case "objetivo":
        if (!value) newErrors.objetivo = "Selecione seu objetivo";
        else delete newErrors.objetivo;
        break;
      case "experienciaAcademia":
        if (!value) newErrors.experienciaAcademia = "Selecione sua experiência";
        else delete newErrors.experienciaAcademia;
        break;
      case "horarioTreino":
        if (!value) newErrors.horarioTreino = "Selecione o horário preferido";
        else delete newErrors.horarioTreino;
        break;
      case "treinoNaSemana":
        if (!value) newErrors.treinoNaSemana = "Selecione quantos treinos por semana";
        else delete newErrors.treinoNaSemana;
        break;
    }

    setErrors(newErrors);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    const newValue = type === "checkbox" ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    validateField(name, newValue);
  };

  const handleMultiSelect = (name: string, value: string, isChecked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      [name]: isChecked
        ? ([...(prev[name as keyof typeof prev] as string[]), value] as string[])
        : ((prev[name as keyof typeof prev] as string[]).filter((item) => item !== value) as string[]),
    }));
  };

  const validateForm = () => {
    const requiredFields = {
      sexo: "Selecione seu sexo",
      idade: "Informe sua idade",
      pesoAtual: "Informe seu peso atual",
      alturaAtual: "Informe sua altura",
      metaDePeso: "Informe sua meta de peso",
      objetivo: "Selecione seu objetivo",
      experienciaAcademia: "Selecione sua experiência",
      horarioTreino: "Selecione o horário preferido",
      treinoNaSemana: "Selecione quantos treinos por semana",
    };

    const newErrors: Record<string, string> = {};

    Object.entries(requiredFields).forEach(([field, message]) => {
      if (!formData[field as keyof typeof formData]) {
        newErrors[field] = message;
      }
    });

    Object.entries(formData).forEach(([field, value]) => {
      validateField(field, value);
    });

    setErrors((prev) => ({ ...prev, ...newErrors }));
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Por favor, corrija os erros no formulário");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        sexo: formData.sexo === "M"||" masculino" ? "masculino" : formData.sexo === "F"||"feminino" ? "feminino" : "outro",
        idade: parseInt(formData.idade),
        pesoAtual: parseFloat(formData.pesoAtual),
        alturaAtual: parseInt(formData.alturaAtual),
        metaDePeso: parseFloat(formData.metaDePeso),
        objetivo: formData.objetivo,
        grupoMuscularFoco: formData.grupoMuscularFoco,
        experienciaAcademia: formData.experienciaAcademia,
        qualidadeAcademia: formData.qualidadeAcademia || undefined,
        treinoNaSemana: parseInt(formData.treinoNaSemana),
        informacaoAdicionais: {
          restricao: formData.restricaoAlimentar || "",
          lesoes: formData.lesoes || "",
          incluirCardio: formData.incluirCardio,
        },
        diasSemanasTreino: formData.diasSemanasTreino,
        horarioTreino: formData.horarioTreino,
      };

      const result = await savePerfilTreino(payload);
      if (result.success) {
        toast.success(result.message || "Perfil atualizado com sucesso!");
        window.location.href = "/Dashboard"        
      } else {
        if (result.errors) setErrors(result.errors);
        toast.error(result.message || "Erro ao atualizar perfil");
      }
    } catch (error) {
      console.error("Erro ao atualizar perfil:", error);
      toast.error("Erro inesperado ao atualizar perfil");
    } finally {
      setLoading(false);
    }
  };

  const gruposMusculares = ["Peito", "Costas", "Ombros", "Braços", "Abdômen", "Pernas", "Glúteos"];
  const diasSemana = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];

  if (isLoadingProfile) {
    return (
      <div className="flex justify-center items-center p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
          <p>Carregando perfil...</p>
        </div>
      </div>
    );
  }

  // helpers de estilo
  const fieldBase =
    "w-full rounded-lg  px-3 py-2.5 text-sm font-medium transition placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-100";
  const ok = "border-gray-200 bg-gray-50 focus:border-blue-500 focus:bg-white";
  const err = "border-red-400 bg-red-50 focus:border-red-500";

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100/50 py-8 px-4"
    >
      <div className="max-w-4xl mx-auto">
        <Form.Root onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl overflow-hidden ring-1 ring-black/5">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
            <PrimaryTitle title="Atualizar suas metas" className="text-white text-2xl font-bold" />
            <p className="text-blue-100 mt-2">Configure seu perfil para treinos personalizados</p>
          </div>

          <div className="p-8 space-y-8">
            {/* Dados Básicos */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 pb-2 border-b border-blue-100">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">1</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Dados Básicos</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="sexo" className="block text-sm font-semibold text-gray-700 mb-2">
                    Selecione seu sexo *
                  </label>
                  <select
                    id="sexo"
                    name="sexo"
                    value={formData.sexo}
                    onChange={handleChange}
                    aria-invalid={!!errors.sexo}
                    aria-describedby={errors.sexo ? "sexo-err" : undefined}
                    className={`${fieldBase} ${errors.sexo ? err : ok}`}
                  >
                    <option value={formData.sexo?formData.sexo:""}>{formData.sexo?formData.sexo:"Selecione..."}</option>
                    <option value="M">Masculino</option>
                    <option value="F">Feminino</option>
                    <option value="O">Outro</option>
                  </select>
                  {errors.sexo && (
                    <p id="sexo-err" className="text-red-500 text-sm mt-1 font-medium">
                      {errors.sexo}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="idade" className="block text-sm font-semibold text-gray-700 mb-2">
                    Idade *
                  </label>
                  <Form.InputText
                    id="idade"
                    name="idade"
                    type="number"
                    placeholder="Sua idade"
                    value={formData.idade}
                    onChange={handleChange}
                    aria-invalid={!!errors.idade}
                    aria-describedby={errors.idade ? "idade-err" : undefined}
                    className={`${fieldBase} ${errors.idade ? err : ok}`}
                  />
                  {errors.idade && (
                    <p id="idade-err" className="text-red-500 text-sm mt-1 font-medium">
                      {errors.idade}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="pesoAtual" className="block text-sm font-semibold text-gray-700 mb-2">
                    Peso atual (kg) *
                  </label>
                  <Form.InputText
                    id="pesoAtual"
                    name="pesoAtual"
                    type="number"
                    step="0.1"
                    placeholder="Ex: 70.5"
                    value={formData.pesoAtual}
                    onChange={handleChange}
                    aria-invalid={!!errors.pesoAtual}
                    aria-describedby={errors.pesoAtual ? "peso-err" : undefined}
                    className={`${fieldBase} ${errors.pesoAtual ? err : ok}`}
                  />
                  {errors.pesoAtual && (
                    <p id="peso-err" className="text-red-500 text-sm mt-1 font-medium">
                      {errors.pesoAtual}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="alturaAtual" className="block text-sm font-semibold text-gray-700 mb-2">
                    Altura (cm) *
                  </label>
                  <Form.InputText
                    id="alturaAtual"
                    name="alturaAtual"
                    type="number"
                    placeholder="Ex: 175"
                    value={formData.alturaAtual}
                    onChange={handleChange}
                    aria-invalid={!!errors.alturaAtual}
                    aria-describedby={errors.alturaAtual ? "altura-err" : undefined}
                    className={`${fieldBase} ${errors.alturaAtual ? err : ok}`}
                  />
                  {errors.alturaAtual && (
                    <p id="altura-err" className="text-red-500 text-sm mt-1 font-medium">
                      {errors.alturaAtual}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="metaDePeso" className="block text-sm font-semibold text-gray-700 mb-2">
                    Meta de peso (kg) *
                  </label>
                  <Form.InputText
                    id="metaDePeso"
                    name="metaDePeso"
                    type="number"
                    step="0.1"
                    placeholder="Ex: 65.0"
                    value={formData.metaDePeso}
                    onChange={handleChange}
                    aria-invalid={!!errors.metaDePeso}
                    aria-describedby={errors.metaDePeso ? "meta-err" : undefined}
                    className={`${fieldBase} ${errors.metaDePeso ? err : ok}`}
                  />
                  {errors.metaDePeso && (
                    <p id="meta-err" className="text-red-500 text-sm mt-1 font-medium">
                      {errors.metaDePeso}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Objetivos e Experiência */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 pb-2 border-b border-blue-100">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">2</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Objetivos e Experiência</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="objetivo" className="block text-sm font-semibold text-gray-700 mb-2">
                    Objetivo principal *
                  </label>
                  <select
                    id="objetivo"
                    name="objetivo"
                    value={formData.objetivo}
                    onChange={handleChange}
                    aria-invalid={!!errors.objetivo}
                    aria-describedby={errors.objetivo ? "objetivo-err" : undefined}
                    className={`${fieldBase} ${errors.objetivo ? err : ok}`}
                  >
                    <option value="">Selecione seu objetivo...</option>
                    <option value="emagrecimento">🔥 Emagrecimento</option>
                    <option value="hipertrofia">💪 Ganho de Massa Muscular</option>
                    <option value="definicao">⚡ Definição</option>
                  </select>
                  {errors.objetivo && (
                    <p id="objetivo-err" className="text-red-500 text-sm mt-1 font-medium">
                      {errors.objetivo}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="experienciaAcademia" className="block text-sm font-semibold text-gray-700 mb-2">
                    Experiência na academia *
                  </label>
                  <select
                    id="experienciaAcademia"
                    name="experienciaAcademia"
                    value={formData.experienciaAcademia}
                    onChange={handleChange}
                    aria-invalid={!!errors.experienciaAcademia}
                    aria-describedby={errors.experienciaAcademia ? "exp-err" : undefined}
                    className={`${fieldBase} ${errors.experienciaAcademia ? err : ok}`}
                  >
                    <option value="">Selecione sua experiência...</option>
                    <option value="iniciante">🌱 Iniciante (0-6 meses)</option>
                    <option value="intermediario">📈 Intermediário (6 meses - 2 anos)</option>
                    <option value="avancado">🏆 Avançado (2+ anos)</option>
                  </select>
                  {errors.experienciaAcademia && (
                    <p id="exp-err" className="text-red-500 text-sm mt-1 font-medium">
                      {errors.experienciaAcademia}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="qualidadeAcademia" className="block text-sm font-semibold text-gray-700 mb-2">
                    Qualidade da academia
                  </label>
                  <select
                    id="qualidadeAcademia"
                    name="qualidadeAcademia"
                    value={formData.qualidadeAcademia}
                    onChange={handleChange}
                    className={`${fieldBase} ${ok}`}
                  >
                    <option value={formData.qualidadeAcademia??""}>{formData.qualidadeAcademia?formData.qualidadeAcademia:"Selecione..."}</option>
                    <option value="basica">🏃 Básica</option>
                    <option value="intermediaria">🏋️ Intermediária</option>
                    <option value="completa">🎯 Completa</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="treinoNaSemana" className="block text-sm font-semibold text-gray-700 mb-2">
                    Treinos por semana *
                  </label>
                  <select
                    id="treinoNaSemana"
                    name="treinoNaSemana"
                    value={formData.treinoNaSemana}
                    onChange={handleChange}
                    aria-invalid={!!errors.treinoNaSemana}
                    aria-describedby={errors.treinoNaSemana ? "treino-err" : undefined}
                    className={`${fieldBase} ${errors.treinoNaSemana ? err : ok}`}
                  >
                    <option value="">Selecione...</option>
                    <option value="2">2 vezes</option>
                    <option value="3">3 vezes</option>
                    <option value="4">4 vezes</option>
                    <option value="5">5 vezes</option>
                    <option value="6">6 vezes</option>
                  </select>
                  {errors.treinoNaSemana && (
                    <p id="treino-err" className="text-red-500 text-sm mt-1 font-medium">
                      {errors.treinoNaSemana}
                    </p>
                  )}
                </div>
              </div>

              {/* Grupos Musculares */}
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-gray-700">Grupos Musculares de Foco (opcional)</label>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {gruposMusculares.map((grupo) => (
                      <div key={grupo} className="relative">
                        <input
                          id={grupo}
                          type="checkbox"
                          checked={formData.grupoMuscularFoco.includes(grupo)}
                          onChange={(e) => handleMultiSelect("grupoMuscularFoco", grupo, e.target.checked)}
                          className="sr-only peer"
                        />
                        <label
                          htmlFor={grupo}
                          className="flex items-center justify-center p-3 rounded-lg border-2 border-gray-200 bg-white cursor-pointer transition-all duration-200 peer-checked:border-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 hover:border-blue-300 hover:bg-blue-50"
                        >
                          <span className="text-sm font-medium">{grupo}</span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Cronograma */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 pb-2 border-b border-blue-100">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">3</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Cronograma</h3>
              </div>

              <div>
                <label htmlFor="horarioTreino" className="block text-sm font-semibold text-gray-700 mb-2">
                  Horário preferido *
                </label>
                <select
                  id="horarioTreino"
                  name="horarioTreino"
                  value={formData.horarioTreino}
                  onChange={handleChange}
                  aria-invalid={!!errors.horarioTreino}
                  aria-describedby={errors.horarioTreino ? "hora-err" : undefined}
                  className={`${fieldBase} ${errors.horarioTreino ? err : ok}`}
                >
                  <option value={formData.horarioTreino?formData.horarioTreino:""}>{formData.horarioTreino?formData.horarioTreino:"Selecione o horário..."}</option>
                  <option value="manha">🌅 Manhã (6h - 12h)</option>
                  <option value="tarde">☀️ Tarde (12h - 18h)</option>
                  <option value="noite">🌙 Noite (18h - 22h)</option>
                </select>
                {errors.horarioTreino && (
                  <p id="hora-err" className="text-red-500 text-sm mt-1 font-medium">
                    {errors.horarioTreino}
                  </p>
                )}
              </div>

              {/* Dias da Semana */}
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-gray-700">Dias da Semana para Treino (opcional)</label>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {diasSemana.map((dia) => (
                      <div key={dia} className="relative">
                        <input
                          id={dia}
                          type="checkbox"
                          checked={formData.diasSemanasTreino.includes(dia)}
                          onChange={(e) => handleMultiSelect("diasSemanasTreino", dia, e.target.checked)}
                          className="sr-only peer"
                        />
                        <label
                          htmlFor={dia}
                          className="flex items-center justify-center p-3 rounded-lg border-2 border-gray-200 bg-white cursor-pointer transition-all duration-200 peer-checked:border-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 hover:border-blue-300 hover:bg-blue-50"
                        >
                          <span className="text-sm font-medium">{dia}</span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Informações Adicionais */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 pb-2 border-b border-blue-100">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">4</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Informações Adicionais</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="restricaoAlimentar" className="block text-sm font-semibold text-gray-700 mb-2">
                    Restrições alimentares
                  </label>
                  <textarea
                    id="restricaoAlimentar"
                    name="restricaoAlimentar"
                    placeholder="Restrições alimentares, alergias ou preferências..."
                    value={formData.restricaoAlimentar}
                    onChange={handleChange}
                    rows={4}
                    className={`${fieldBase} ${ok} resize-none`}
                  />
                </div>

                <div>
                  <label htmlFor="lesoes" className="block text-sm font-semibold text-gray-700 mb-2">
                    Lesões e limitações
                  </label>
                  <textarea
                    id="lesoes"
                    name="lesoes"
                    placeholder="Lesões, limitações físicas ou exercícios que deve evitar..."
                    value={formData.lesoes}
                    onChange={handleChange}
                    rows={4}
                    className={`${fieldBase} ${ok} resize-none`}
                  />
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <input
                    id="incluirCardio"
                    type="checkbox"
                    name="incluirCardio"
                    checked={formData.incluirCardio}
                    onChange={handleChange}
                    className="h-5 w-5 rounded border-2 border-blue-300 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0"
                  />
                  <label htmlFor="incluirCardio" className="text-sm font-semibold text-gray-700 flex items-center">
                    <span className="mr-2">❤️</span>
                    Incluir exercícios cardiovasculares
                  </label>
                </div>
                <p className="text-xs text-gray-600 mt-2 pl-8">Adiciona exercícios aeróbicos ao seu plano de treino</p>
              </div>
            </div>

            {/* Botões */}
            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-8 border-t-2 border-gray-100">
              <button
                type="button"
                disabled={loading}
                onClick={() => window.history.back()}
                className="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed border-2 border-gray-200 hover:border-gray-300"
              >
                Cancelar
              </button>

              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Salvando...
                  </span>
                ) : (
                  "Salvar Alterações"
                )}
              </button>
            </div>
          </div>
        </Form.Root>
      </div>
    </motion.div>
  );
}
