import { motion } from "framer-motion";
import { CaseProps } from "../../Types/TypesCase";
import { Heart } from "lucide-react";
export default function Case2({getFieldError,formInformation,setFormInformation,selectClasses}:CaseProps){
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
                Seus objetivos
              </h2>
              <p className="text-gray-600">Qual é o seu principal objetivo?</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Objetivo principal
              </label>
              <select
                value={formInformation.objetivo}
                onChange={(e) =>
                  setFormInformation({
                    ...formInformation,
                    objetivo: e.target.value,
                  })
                }
                className={selectClasses}
              >
                <option value="">Selecione um objetivo</option>
                <option value="definicao">Definição muscular</option>
                <option value="emagrecimento">Emagrecimento</option>
                <option value="hipertrofia">Hipertrofia</option>
              </select>
              {getFieldError('objetivo')}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantos dias por semana você pretende treinar?
              </label>
              <select
                value={formInformation.treinoNaSemana}
                onChange={(e) =>
                  setFormInformation({
                    ...formInformation,
                    treinoNaSemana: Number(e.target.value),
                  })
                }
                className={selectClasses}
              >
                <option value={1}>1 dia por semana</option>
                <option value={2}>2 dias por semana</option>
                <option value={3}>3 dias por semana</option>
                <option value={4}>4 dias por semana</option>
                <option value={5}>5 dias por semana</option>
                <option value={6}>6 dias por semana</option>
                <option value={7}>7 dias por semana</option>
              </select>
              {getFieldError('treinoNaSemana')}
            </div>
          </motion.div>
    )
}