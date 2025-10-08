import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { CaseProps } from "../../Types/TypesCase";

export default function Case4({
  formInformation,
  setFormInformation,
  inputClasses,
}: CaseProps) {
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
                Preferências e restrições
              </h2>
              <p className="text-gray-600">
                Nos conte sobre suas limitações ou preferências
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Restrições alimentares
                </label>
                <input
                  type="text"
                  placeholder="Ex: vegetariano, intolerância à lactose..."
                  value={formInformation.informacaoAdicionais.restricao}
                  onChange={(e) =>
                    setFormInformation({
                      ...formInformation,
                      informacaoAdicionais: {
                        ...formInformation.informacaoAdicionais,
                        restricao: e.target.value,
                      },
                    })
                  }
                  className={inputClasses}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Lesões ou limitações físicas
                </label>
                <input
                  type="text"
                  placeholder="Ex: problema no joelho, dor nas costas..."
                  value={formInformation.informacaoAdicionais.lesoes}
                  onChange={(e) =>
                    setFormInformation({
                      ...formInformation,
                      informacaoAdicionais: {
                        ...formInformation.informacaoAdicionais,
                        lesoes: e.target.value,
                      },
                    })
                  }
                  className={inputClasses}
                />
              </div>

              <div>
                <label className="flex items-center cursor-pointer p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    checked={formInformation.informacaoAdicionais.incluirCardio}
                    onChange={(e) =>
                      setFormInformation({
                        ...formInformation,
                        informacaoAdicionais: {
                          ...formInformation.informacaoAdicionais,
                          incluirCardio: e.target.checked,
                        },
                      })
                    }
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-3 text-gray-700">
                    Desejo incluir exercícios de cardio
                  </span>
                </label>
              </div>
            </div>
          </motion.div>
    )
}