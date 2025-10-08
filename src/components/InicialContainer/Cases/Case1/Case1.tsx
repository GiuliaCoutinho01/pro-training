import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { CaseProps } from "../../Types/TypesCase";
export default function Case1({formInformation,setFormInformation,inputClasses,getFieldError}:CaseProps){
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
                Vamos conhecer você
              </h2>
              <p className="text-gray-600">Conte-nos um pouco sobre você</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sexo
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="sexo"
                      value="masculino"
                      checked={formInformation.sexo === "masculino"}
                      onChange={(e) =>
                        setFormInformation({
                          ...formInformation,
                          sexo: e.target.value,
                        })
                      }
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-gray-700">Masculino</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="sexo"
                      value="feminino"
                      checked={formInformation.sexo === "feminino"}
                      onChange={(e) =>
                        setFormInformation({
                          ...formInformation,
                          sexo: e.target.value,
                        })
                      }
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-gray-700">Feminino</span>
                  </label>
                </div>
                {getFieldError('sexo')}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Idade
                  </label>
                  <input
                    type="number"
                    placeholder="25"
                    value={formInformation.idade || ""}
                    onChange={(e) =>
                      setFormInformation({
                        ...formInformation,
                        idade: Number(e.target.value),
                      })
                    }
                    className={inputClasses}
                  />
                  {getFieldError('idade')}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Peso (kg)
                  </label>
                  <input
                    type="number"
                    placeholder="70"
                    value={formInformation.pesoAtual || ""}
                    onChange={(e) =>
                      setFormInformation({
                        ...formInformation,
                        pesoAtual: Number(e.target.value),
                      })
                    }
                    className={inputClasses}
                  />
                  {getFieldError('pesoAtual')}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Altura (cm)
                  </label>
                  <input
                    type="number"
                    placeholder="175"
                    value={formInformation.alturaAtual || ""}
                    onChange={(e) =>
                      setFormInformation({
                        ...formInformation,
                        alturaAtual: Number(e.target.value),
                      })
                    }
                    className={inputClasses}
                  />
                  {getFieldError('alturaAtual')}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Meta de peso (kg)
                  </label>
                  <input
                    type="number"
                    placeholder="75"
                    value={formInformation.metaDePeso || ""}
                    onChange={(e) =>
                      setFormInformation({
                        ...formInformation,
                        metaDePeso: Number(e.target.value),
                      })
                    }
                    className={inputClasses}
                  />
                  {getFieldError('metaDePeso')}
                </div>
              </div>
            </div>
          </motion.div>
    )
}