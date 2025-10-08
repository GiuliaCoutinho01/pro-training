"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Heart, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import checkFirstAccess from "@/actions/RegisterInicial/checkFirstAccess";
import savePerfilTreino, {
  ValidationErrors,
} from "@/actions/RegisterInicial/savePerfilTreino";
import IsLoadingAccess from "./Loading/IsLoadingAccess";
import HasAccess from "./Loading/HasAccess";
import Case5 from "./Cases/Case5/Case5";
import { FormInformation } from "./Types/TypesCase";
import Case4 from "./Cases/Case4/Case4";
import Case3 from "./Cases/Case3/Case3";
import Case2 from "./Cases/Case2/Case2";
import Case1 from "./Cases/Case1/Case1";

export default function InicialContainer() {
  const [formInformation, setFormInformation] = useState<FormInformation>({
    sexo: "",
    idade: 0,
    pesoAtual: 0,
    alturaAtual: 0,
    metaDePeso: 0,
    objetivo: "",
    grupoMuscularFoco: [],
    experienciaAcademia: "",
    qualidadeAcademia: "",
    treinoNaSemana: 3,
    informacaoAdicionais: {
      restricao: "",
      lesoes: "",
      incluirCardio: false,
    },
    diasSemanasTreino: [],
    horarioTreino: "",
  });

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isLoadingAccess, setIsLoadingAccess] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);
  const totalSteps = 5;

  useEffect(() => {
    const checkAccess = async () => {
      try {
        setIsLoadingAccess(true);
        const result = await checkFirstAccess();

        if (!result.success) {
          toast.error(result.message);
          setTimeout(() => {
            window.location.href = "/Dashboard";
          }, 2000);
          return;
        }

        if (!result.hasFirstAccess) {
          toast.warning("Você já completou o formulário inicial!");
          setTimeout(() => {
            window.location.href = "/Dashboard";
          }, 2000);
          return;
        }

        // Se chegou aqui, pode continuar no formulário
        setHasAccess(true);
      } catch (error) {
        console.error("Erro ao verificar acesso:", error);
        toast.error("Erro ao verificar permissões");
        setTimeout(() => {
          window.location.href = "/Dashboard";
        }, 2000);
      } finally {
        setIsLoadingAccess(false);
      }
    };

    checkAccess();
  }, []);


  const getProgressPercentage = () => (step / totalSteps) * 100;

  const isStepValid = () => {
    switch (step) {
      case 1:
        return (
          formInformation.sexo &&
          formInformation.idade > 0 &&
          formInformation.pesoAtual > 0 &&
          formInformation.alturaAtual > 0 &&
          formInformation.metaDePeso > 0
        );
      case 2:
        return formInformation.objetivo !== "";
      case 3:
        return formInformation.experienciaAcademia !== "";
      case 4:
        return true; // Opcional
      case 5:
        return formInformation.horarioTreino !== "";
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (isStepValid() && step < totalSteps) {
      setErrors({}); // Limpar erros ao avançar
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setErrors({}); // Limpar erros ao voltar
      setStep(step - 1);
    }
  };

  const handleFinish = async () => {
    if (!isStepValid()) {
      toast.error("Por favor, preencha todos os campos obrigatórios");
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const result = await savePerfilTreino(formInformation);

      if (result.success) {
        toast.success(result.message);
        setTimeout(() => {
          window.location.href = "/Dashboard";
        }, 1500);
      } else {
        if (result.errors) {
          setErrors(result.errors);
          const errorFields = Object.keys(result.errors);
          if (
            errorFields.some((field) =>
              [
                "sexo",
                "idade",
                "pesoAtual",
                "alturaAtual",
                "metaDePeso",
              ].includes(field)
            )
          ) {
            setStep(1);
          } else if (errorFields.includes("objetivo")) {
            setStep(2);
          } else if (errorFields.includes("experienciaAcademia")) {
            setStep(3);
          } else if (errorFields.includes("horarioTreino")) {
            setStep(5);
          }
        }
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Erro ao salvar perfil:", error);
      toast.error("Erro inesperado. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getFieldError = (fieldName: string) => {
    return errors[fieldName] ? (
      <p className="text-red-500 text-sm mt-1">{errors[fieldName]}</p>
    ) : null;
  };

  if (isLoadingAccess) {
    return <IsLoadingAccess />;
  }

  if (!hasAccess) {
    return <HasAccess />;
  }

  // responsável por renderizar o step atual
  const formStep = () => {
    const inputClasses = `w-full px-4 py-3 border rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 transition-all duration-200 ${
      errors.general
        ? "border-red-300 focus:ring-red-500 focus:border-red-500"
        : "border-slate-300 focus:ring-blue-500 focus:border-blue-500"
    }`;
    const selectClasses = `w-full px-4 py-3 border rounded-lg text-gray-900 focus:outline-none focus:ring-2 transition-all duration-200 bg-white ${
      errors.general
        ? "border-red-300 focus:ring-red-500 focus:border-red-500"
        : "border-slate-300 focus:ring-blue-500 focus:border-blue-500"
    }`;

    switch (step) {
      case 1:
        return (
          <Case1
            formInformation={formInformation}
            inputClasses={inputClasses}
            setFormInformation={setFormInformation}
            getFieldError={getFieldError}
            selectClasses={selectClasses}
          />
        );

      case 2:
        return (
          <Case2
            formInformation={formInformation}
            inputClasses={inputClasses}
            setFormInformation={setFormInformation}
            getFieldError={getFieldError}
            selectClasses={selectClasses}
          />
        );

      case 3:
        return (
          <Case3
            formInformation={formInformation}
            inputClasses={inputClasses}
            setFormInformation={setFormInformation}
            getFieldError={getFieldError}
            selectClasses={selectClasses}
          />
        );

      case 4:
        return (
          <Case4
            getFieldError={getFieldError}
            selectClasses={""}
            formInformation={formInformation}
            inputClasses={inputClasses}
            setFormInformation={setFormInformation}
          />
        );

      case 5:
        return (
          <Case5
            getFieldError={getFieldError}
            formInformation={formInformation}
            setFormInformation={setFormInformation}
            selectClasses={selectClasses}
          />
        );

      default:
        return (
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Heart className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Parabéns!</h2>
            <p className="text-gray-600">Formulário finalizado com sucesso!</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center  px-4">
      <div className="max-w-2xl w-full mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          {/* Progress Bar */}
          <div className="px-6 pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">
                Etapa {step} de {totalSteps}
              </span>
              <span className="text-sm font-medium text-blue-600">
                {Math.round(getProgressPercentage())}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${getProgressPercentage()}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Error Alert Global */}
          {errors.general && (
            <div className="mx-6 mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm">{errors.general}</p>
            </div>
          )}

          {/* Form Content */}
          <div className="p-6">{formStep()}</div>

          {/* Navigation Buttons */}
          <div className="px-6 pb-6">
            <div className="flex justify-between items-center gap-4">
              {step > 1 ? (
                <button
                  onClick={handlePrevious}
                  disabled={isSubmitting}
                  className="flex items-center px-6 py-3 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Anterior
                </button>
              ) : (
                <div></div>
              )}

              {step < totalSteps ? (
                <button
                  onClick={handleNext}
                  disabled={!isStepValid() || isSubmitting}
                  className={`flex items-center px-6 py-3 rounded-lg transition-all duration-200 font-medium ${
                    isStepValid() && !isSubmitting
                      ? "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Salvando...
                    </>
                  ) : (
                    <>
                      Próximo
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </button>
              ) : (
                <button
                  onClick={handleFinish}
                  disabled={!isStepValid() || isSubmitting}
                  className={`flex items-center px-6 py-3 rounded-lg transition-all duration-200 font-medium ${
                    isStepValid() && !isSubmitting
                      ? "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Finalizando...
                    </>
                  ) : (
                    <>
                      Finalizar
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
