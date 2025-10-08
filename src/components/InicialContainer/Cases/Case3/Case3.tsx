import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { CaseProps } from "../../Types/TypesCase";

export default function Case3({formInformation,setFormInformation,selectClasses,getFieldError}:CaseProps){
    return(
              <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Heart className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Sua experiência
              </h2>
              <p className="text-gray-600">
                Qual o seu nível de experiência com exercícios?
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Experiência com academia
              </label>
              <select
                value={formInformation.experienciaAcademia}
                onChange={(e) =>
                  setFormInformation({
                    ...formInformation,
                    experienciaAcademia: e.target.value,
                  })
                }
                className={selectClasses}
              >
                <option value="">Selecione seu nível</option>
                <option value="iniciante">Iniciante (0-6 meses)</option>
                <option value="intermediario">
                  Intermediário (6-24 meses)
                </option>
                <option value="avancado">Avançado (2+ anos)</option>
              </select>
              {getFieldError('experienciaAcademia')}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Qualidade da sua academia (opcional)
              </label>
              <select
                value={formInformation.qualidadeAcademia || ""}
                onChange={(e) =>
                  setFormInformation({
                    ...formInformation,
                    qualidadeAcademia: e.target.value,
                  })
                }
                className={selectClasses}
              >
                <option value="">Selecione (opcional)</option>
                <option value="basica">Básica (equipamentos limitados)</option>
                <option value="intermediaria">Intermediária (boa variedade)</option>
                <option value="completa">Completa (todos equipamentos)</option>
              </select>
            </div>
          </motion.div>
    )
}