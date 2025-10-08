"use client";
import React, { useEffect, useState } from "react";
import {
  Calendar,
  Target,
  TrendingUp,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import getDashboardData from "@/actions/DashboardData/DashboardData";
import {
  registrarTreino,
  RegistrarTreinoData,
} from "@/actions/ControleTreinoComponents/registrarTreino";
import {
  buscarRegistrosTreino,
  RegistroTreinoType,
} from "@/actions/ControleTreinoComponents/buscarRegistrosTreino";
type Musculo = string;
export default function ControleTreinoComponents() {
  const [diasPlaneados, setDiasPlaneados] = useState<string[]>([]);
  const [registros, setRegistros] = useState<RegistroTreinoType[]>([]);
  const [loading, setLoading] = useState(true);
  const [semanaAtual, setSemanaAtual] = useState(new Date());
  const [showModal, setShowModal] = useState(false);
  const [treino, setTreino] = useState<Musculo[]>([]);
  const [treinoSelecionado, setTreinoSelecionado] = useState<{
    data: string;
    diaSemana: string;
    realizado: boolean;
  } | null>(null);

  const diasSemana = [
    "Domingo",
    "Segunda",
    "Terça",
    "Quarta",
    "Quinta",
    "Sexta",
    "Sábado",
  ];
  const diasSemanaAbrev = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

  useEffect(() => {
    carregarDados();
      console.log(treino);
  }, []);

  async function carregarDados() {
    setLoading(true);
    try {
      const [dashboardResponse, registrosResponse] = await Promise.all([
        getDashboardData(),
        buscarRegistrosTreino(),
      ]);
       const response = await getDashboardData();
     if (response?.success && response?.data?.perfilTreino) {
             const p = response.data.perfilTreino;

   setTreino(p.grupoMuscularFoco);
     }
      

      if (dashboardResponse.data?.perfilTreino?.diasSemanasTreino) {
        setDiasPlaneados(dashboardResponse.data.perfilTreino.diasSemanasTreino);
      }

      if (registrosResponse.data) {
        setRegistros(registrosResponse.data);
      }
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    } finally {
      setLoading(false);
    }
  }

  function obterSemana(data: Date) {
    const inicio = new Date(data);
    const dia = inicio.getDay();
    inicio.setDate(inicio.getDate() - dia);

    const semana = [];
    for (let i = 0; i < 7; i++) {
      const dia = new Date(inicio);
      dia.setDate(inicio.getDate() + i);
      semana.push(dia);
    }
    return semana;
  }

  function formatarData(data: Date): string {
    return data.toISOString().split("T")[0];
  }

  function verificarTreinoRealizado(data: Date): boolean {
    const dataStr = formatarData(data);
    return registros.some(
      (r) => formatarData(new Date(r.dataTreino)) === dataStr && r.realizado
    );
  }

  function isDiaPlaneado(data: Date): boolean {
    const diaSemana = diasSemana[data.getDay()];
    return diasPlaneados.includes(diaSemana);
  }

  async function handleRegistrarTreino(data: RegistrarTreinoData) {
    try {
      const response = await registrarTreino(data);
      if (response.success) {
        await carregarDados();
        setShowModal(false);
        setTreinoSelecionado(null);
      }
    } catch (error) {
      console.error("Erro ao registrar treino:", error);
    }
  }

  function abrirModalTreino(data: Date, realizado: boolean) {
    const diaSemana = diasSemana[data.getDay()];
    setTreinoSelecionado({
      data: formatarData(data),
      diaSemana,
      realizado,
    });
    setShowModal(true);
  }

  const semana = obterSemana(semanaAtual);
  const treinosRealizados = registros.filter((r) => r.realizado).length;
  const totalPlaneado = diasPlaneados.length;
  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2">Carregando...</span>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
          <div className="p-2 text-white bg-blue-400 w-20 text-center rounded-[15px] ">
        <a href="/Dashboard" >Voltar</a>

        </div>
      <div className="bg-white rounded-lg shadow-sm p-6">
    
        <h1 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Calendar className="text-blue-600" />
          Controle de Treinos
        </h1>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Target className="text-blue-600" size={24} />
              <div>
                <p className="text-sm text-gray-600">Treinos por semana</p>
                <p className="text-xl font-bold text-blue-600">
                  {totalPlaneado}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-600" size={24} />
              <div>
                <p className="text-sm text-gray-600">Realizados (30 dias)</p>
                <p className="text-xl font-bold text-green-600">
                  {treinosRealizados}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="text-purple-600" size={24} />
              <div>
                <p className="text-sm text-gray-600">Consistência</p>
                <p className="text-xl font-bold text-purple-600">
                  {totalPlaneado > 0
                    ? Math.round(
                        (treinosRealizados / (totalPlaneado * 4)) * 100
                      )
                    : 0}
                  %
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dias planejados */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Dias Planejados
          </h3>
          <div className="flex flex-wrap gap-2">
            {diasPlaneados.length > 0 ? (
              diasPlaneados.map((dia, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {dia}
                </span>
              ))
            ) : (
              <p className="text-gray-500">Nenhum dia configurado</p>
            )}
          </div>
        </div>
       
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Grupo Muscular
          </h3>
          <div className="flex flex-wrap gap-2">
            {treino.map((g) => {
  return (
    <span
      key={g}
      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
    >
      {g}
    </span>
  );
})}
          </div>
        </div>
       
      </div>

      {/* Calendário Semanal */}
      <div className="bg-white rounded-lg shadow-sm p-6  ">
        <div className="md:flex sm:flex-col  items-center  justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Esta Semana</h2>
          <div className="flex  items-center gap-2 ">
            <button
              onClick={() => {
                const novaData = new Date(semanaAtual);
                novaData.setDate(novaData.getDate() - 7);
                setSemanaAtual(novaData);
              }}
              className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded "
            >
              ← Anterior
            </button>
            <button
              onClick={() => setSemanaAtual(new Date())}
              className="px-3 py-1 text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 rounded"
            >
              Hoje
            </button>
            <button
              onClick={() => {
                const novaData = new Date(semanaAtual);
                novaData.setDate(novaData.getDate() + 7);
                setSemanaAtual(novaData);
              }}
              className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded"
            >
              Próxima →
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-7  gap-2  sm:grid-cols-2 lg:grid-cols-7">
          {semana.map((data, index) => {
            const isPlaneado = isDiaPlaneado(data);
            const isRealizado = verificarTreinoRealizado(data);
            const isHoje = formatarData(data) === formatarData(new Date());

            return (
              <div
                key={index}
                className={`
                  p-3 rounded-lg border-2 cursor-pointer transition-all 
                  ${isHoje ? "border-blue-400 bg-blue-50" : "border-gray-200"}
                  ${isPlaneado ? "bg-gray-50" : ""}
                  ${isRealizado ? "bg-green-100 border-green-300" : ""}
                  hover:shadow-md
                `}
                onClick={() =>
                  isPlaneado && abrirModalTreino(data, isRealizado)
                }
              >
                <div className="text-center">
                  <p className="text-xs text-gray-600 font-medium">
                    {diasSemanaAbrev[index]}
                  </p>
                  <p
                    className={`text-lg font-bold ${isHoje ? "text-blue-600" : "text-gray-900"}`}
                  >
                    {data.getDate()}
                  </p>

                  <div className="mt-2 flex justify-center">
                    {isPlaneado ? (
                      isRealizado ? (
                        <CheckCircle2 className="text-green-500" size={20} />
                      ) : (
                        <XCircle className="text-gray-400" size={20} />
                      )
                    ) : (
                      <div className="w-5 h-5"></div>
                    )}
                  </div>

                  {isPlaneado && (
                    <p className="text-xs text-gray-500 mt-1">
                      {isRealizado ? "Realizado" : "Planejado"}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal de Registro */}
      {showModal && treinoSelecionado && (
        <ModalRegistroTreino
          treino={treinoSelecionado}
          onClose={() => {
            setShowModal(false);
            setTreinoSelecionado(null);
          }}
          onSave={handleRegistrarTreino}
        />
      )}
    </div>
  );
}

function ModalRegistroTreino({
  treino,
  onClose,
  onSave,
}: {
  treino: { data: string; diaSemana: string; realizado: boolean };
  onClose: () => void;
  onSave: (data: RegistrarTreinoData) => Promise<void>;
}) {
  const [realizado, setRealizado] = useState(treino.realizado);
  const [duracao, setDuracao] = useState<number | undefined>(undefined);
  const [intensidade, setIntensidade] = useState<number | undefined>(undefined);
  const [observacoes, setObservacoes] = useState("");

  async function handleSubmit() {
    await onSave({
      dataTreino: treino.data,
      realizado,
      diaSemana: treino.diaSemana,
      duracao,
      intensidade,
      observacoes: observacoes || undefined,
    });
  }

  return (
    <div className="fixed inset-0 bg-black/40  backdrop-blur-sm  bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Registrar Treino - {treino.diaSemana}
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Data:{" "}
          {new Date(treino.data + "T00:00:00").toLocaleDateString("pt-BR")}
        </p>

        <div className="space-y-4">
          <div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={realizado}
                onChange={(e) => setRealizado(e.target.checked)}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm font-medium">Treino realizado</span>
            </label>
          </div>

          {realizado && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Duração (minutos)
                </label>
                <input
                  type="number"
                  min="1"
                  max="300"
                  value={duracao || ""}
                  onChange={(e) =>
                    setDuracao(
                      e.target.value ? parseInt(e.target.value) : undefined
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ex: 60"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Intensidade (1-10)
                </label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={intensidade || ""}
                  onChange={(e) =>
                    setIntensidade(
                      e.target.value ? parseInt(e.target.value) : undefined
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ex: 7"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Observações
                </label>
                <textarea
                  value={observacoes}
                  onChange={(e) => setObservacoes(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Como foi o treino hoje?"
                />
              </div>
            </>
          )}

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              Salvar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
