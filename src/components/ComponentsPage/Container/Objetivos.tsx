import { PieChartIcon } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

type DadoObjetivo = {
  name: string;
  value: number;
  fill: string;
};

type ObjetivosProps = {
  dadosObjetivos: DadoObjetivo[];
};

export default function Objetivos({ dadosObjetivos }: ObjetivosProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Status dos Objetivos
      </h3>

      <PieChartIcon className="w-5 h-5 text-gray-500 mb-2" />

      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={dadosObjetivos}
            cx="50%"
            cy="50%"
            innerRadius={40}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {dadosObjetivos.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
            }}
            formatter={(value: number) => [`${value}%`, "Progresso"]}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
