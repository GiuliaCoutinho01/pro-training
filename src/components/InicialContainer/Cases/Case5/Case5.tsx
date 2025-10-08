import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { CaseProps } from "../../Types/TypesCase";


export default function Case5({
  getFieldError,
  formInformation,
  setFormInformation,
  selectClasses,
}: CaseProps) {
  return (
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
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Cronograma de treino</h2>
        <p className="text-gray-600">Quando você prefere treinar?</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Horário preferido
        </label>
        <select
          value={formInformation.horarioTreino}
          onChange={(e) =>
            setFormInformation((prev) => ({
              ...prev,
              horarioTreino: e.target.value as typeof prev.horarioTreino,
            }))
          }
          className={selectClasses}
        >
          <option value="">Quando você prefere treinar?</option>
          <option value="manha">Manhã (6h-12h)</option>
          <option value="tarde">Tarde (12h-18h)</option>
          <option value="noite">Noite (18h-22h)</option>
          <option value="madrugada">Madrugada (22h-6h)</option>
        </select>
        {getFieldError("horarioTreino")}
      </div>
    </motion.div>
  );
}
