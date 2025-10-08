import { DashboardPerfil } from "@/actions/DashboardData/DashboardData";
import { Target } from "lucide-react";
type MetaPeso ={
   perfilTreino: DashboardPerfil
}
export default function MetaPeso({perfilTreino}:MetaPeso){
    return(
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Meta de Peso</p>
                <p className="text-2xl font-bold text-gray-900">
                  {perfilTreino.metaDePeso}kg
                </p>
                <p className="text-sm text-green-600">
                  -
                  {(perfilTreino.pesoAtual - perfilTreino.metaDePeso).toFixed(
                    1
                  )}
                  kg restantes
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <Target className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
    )
}