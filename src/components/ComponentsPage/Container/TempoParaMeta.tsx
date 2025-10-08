import { DashboardPerfil } from "@/actions/DashboardData/DashboardData";
import { Calendar } from "lucide-react";
type PropsTempoMeta ={
    tempoParaMeta:number
    perfilTreino:DashboardPerfil
}
export default function TempoParaMeta({tempoParaMeta,perfilTreino}:PropsTempoMeta){
    return(
        <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Previsão para Meta</h3>
            <div className="flex flex-col items-center justify-center h-48">
              <div className="flex items-center mb-4">
                <Calendar className="w-8 h-8 text-blue-600 mr-3" />
                <div>
                  <p className="text-3xl font-bold text-gray-900">{tempoParaMeta}</p>
                  <p className="text-gray-600">semanas</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 text-center">
                Para atingir {perfilTreino.metaDePeso}kg com base no seu plano atual
              </p>
            </div>
          </div>
    )
}