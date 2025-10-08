import { DashboardPerfil } from "@/actions/DashboardData/DashboardData";

interface SeuPerfilProps {
  perfilTreino: DashboardPerfil;
}

function ProfileRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-gray-600">{label}:</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

export default function SeuPerfil({ perfilTreino }: SeuPerfilProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Seu Perfil</h3>
      <div className="space-y-3">
        <ProfileRow label="Idade" value={`${perfilTreino.idade} anos`} />
        <ProfileRow label="Altura" value={`${perfilTreino.alturaAtual}cm`} />
        <ProfileRow label="Peso Atual" value={`${perfilTreino.pesoAtual}kg`} />
        <ProfileRow
          label="Objetivo"
          value={<span className="capitalize">{perfilTreino.objetivo}</span>}
        />
        <ProfileRow
          label="Experiência"
          value={<span className="capitalize">{perfilTreino.experienciaAcademia}</span>}
        />
        <ProfileRow
          label="Cardio"
          value={perfilTreino.incluirCardio ? "Sim" : "Não"}
        />
      </div>
    </div>
  );
}
