"use client";

import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
 
} from "recharts";
import {
  TrendingDown,
  Activity,
  Scale,
  Loader2,
  AlertTriangle,
  User,
} from "lucide-react";

import getDashboardData from "@/actions/DashboardData/DashboardData";
import type { GetDashboardDataResponse } from "@/actions/DashboardData/DashboardData";
import SeuPerfil from "./Container/SeuPerfil";
import TempoParaMeta from "./Container/TempoParaMeta";
import Objetivos from "./Container/Objetivos";
import MetaPeso from "./Container/MetaPeso";

export default function Main() {
  const [dashboardData, setDashboardData] = useState<
    GetDashboardDataResponse["data"] | null
  >(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await getDashboardData();
        if (!res.success) {
          setError(res.message || "Falha ao carregar dados");
          return;
        }
        setDashboardData(res.data ?? null);
      } catch (err) {
        console.error("Erro ao carregar dashboard:", err);
        setError("Erro inesperado ao carregar os dados");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Carregando Dashboard
          </h2>
          <p className="text-gray-600">Processando seus dados de treino...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="text-center max-w-md">
          <AlertTriangle className="w-12 h-12 text-red-600 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Erro ao Carregar Dashboard
          </h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Tentar Novamente
          </button>
        </div>
      </main>
    );
  }

  if (!dashboardData?.perfilTreino) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="text-center max-w-md">
          <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        </div>
        <div className="text-center max-w-md">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Perfil Incompleto
          </h2>
          <p className="text-gray-600 mb-4">
            Complete seu perfil de treino para visualizar o dashboard.
          </p>
          <a
            href="/perfil"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Completar Perfil
          </a>
        </div>
      </main>
    );
  }

  const { usuario, perfilTreino, computed } = dashboardData;
  const imc = computed?.imc ?? 0;
  const categoriaIMC = computed?.categoriaIMC ?? {
    categoria: "N/A",
    cor: "#6B7280",
  };
  const intensidadeMedia = computed?.intensidadeMedia ?? 0;
  const perdaSemanal = computed?.perdaSemanal ?? 0;
  const dadosProgresso = computed?.dadosProgresso ?? [];
  const tempoParaMeta = computed?.tempoParaMetaSemanas ?? 0;

  const dadosIntensidade = [
    { dia: "Seg", intensidade: intensidadeMedia * 0.9 },
    {
      dia: "Ter",
      intensidade:
        perfilTreino.treinoNaSemana >= 2 ? intensidadeMedia * 0.8 : 0,
    },
    { dia: "Qua", intensidade: intensidadeMedia * 1.1 },
    {
      dia: "Qui",
      intensidade:
        perfilTreino.treinoNaSemana >= 4 ? intensidadeMedia * 0.95 : 0,
    },
    { dia: "Sex", intensidade: intensidadeMedia },
    {
      dia: "Sáb",
      intensidade:
        perfilTreino.treinoNaSemana >= 6 ? intensidadeMedia * 0.7 : 0,
    },
    {
      dia: "Dom",
      intensidade:
        perfilTreino.treinoNaSemana >= 7 ? intensidadeMedia * 0.6 : 0,
    },
  ];

  const progressoAtual = Math.min(
    15,
    ((perfilTreino.pesoAtual - perfilTreino.metaDePeso) /
      (perfilTreino.pesoAtual - perfilTreino.metaDePeso)) *
      15
  );
  const dadosObjetivos = [
    { name: "Concluído", value: Math.max(5, progressoAtual), fill: "#10B981" },
    { name: "Em andamento", value: 60 - progressoAtual, fill: "#F59E0B" },
    { name: "Pendente", value: 35, fill: "#6B7280" },
  ];

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Olá, {usuario.nome}! 👋
          </h1>
          <p className="text-gray-600">
            Acompanhe seu progresso e metas de forma inteligente
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">IMC Atual</p>
                <p className="text-2xl font-bold text-gray-900">{imc}</p>
                <p className="text-sm" style={{ color: categoriaIMC.cor }}>
                  {categoriaIMC.categoria}
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Scale className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

        <MetaPeso perfilTreino={perfilTreino}/>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Intensidade Média</p>
                <p className="text-2xl font-bold text-gray-900">
                  {intensidadeMedia}%
                </p>
                <p className="text-sm text-orange-600">
                  {perfilTreino.treinoNaSemana}x por semana
                </p>
              </div>
              <div className="p-3 bg-orange-100 rounded-lg">
                <Activity className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Perda Estimada</p>
                <p className="text-2xl font-bold text-gray-900">
                  {perdaSemanal.toFixed(1)}kg
                </p>
                <p className="text-sm text-purple-600">por semana</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <TrendingDown className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Projeção de Progresso (16 semanas)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dadosProgresso}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="semana"
                  tick={{ fontSize: 12 }}
                  axisLine={{ stroke: "#e5e7eb" }}
                />
                <YAxis
                  domain={["dataMin - 2", "dataMax + 2"]}
                  tick={{ fontSize: 12 }}
                  axisLine={{ stroke: "#e5e7eb" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                  formatter={(value, name) => [
                    value ? `${value}kg` : "N/A",
                    name === "pesoEstimado"
                      ? "Peso Estimado"
                      : name === "pesoMeta"
                        ? "Meta"
                        : "Peso Atual",
                  ]}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="pesoEstimado"
                  stroke="#3B82F6"
                  strokeWidth={3}
                  dot={{ fill: "#3B82F6", strokeWidth: 2 }}
                  name="Peso Estimado"
                />
                <Line
                  type="monotone"
                  dataKey="pesoMeta"
                  stroke="#10B981"
                  strokeDasharray="5 5"
                  strokeWidth={2}
                  dot={false}
                  name="Meta"
                />
                <Line
                  type="monotone"
                  dataKey="pesoReal"
                  stroke="#EF4444"
                  strokeWidth={3}
                  dot={{ fill: "#EF4444", strokeWidth: 2 }}
                  connectNulls={false}
                  name="Peso Atual"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Intensidade de Treino Semanal
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dadosIntensidade}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="dia"
                  tick={{ fontSize: 12 }}
                  axisLine={{ stroke: "#e5e7eb" }}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fontSize: 12 }}
                  axisLine={{ stroke: "#e5e7eb" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number) => [
                    `${value.toFixed(0)}%`,
                    "Intensidade",
                  ]}
                />
                <Bar
                  dataKey="intensidade"
                  fill="#8B5CF6"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Segunda linha */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Objetivos dadosObjetivos={dadosObjetivos} />
          <TempoParaMeta
            tempoParaMeta={tempoParaMeta}
            perfilTreino={perfilTreino}
          />

          <SeuPerfil perfilTreino={perfilTreino} />
        </div>
      </div>
    </main>
  );
}
