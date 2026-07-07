import { motion } from "motion/react";
import { 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Bar,
  ComposedChart,
  Cell
} from "recharts";
import { LayoutGrid, LineChart, ChevronDown } from "lucide-react";
import { DailyExpense } from "../types";

interface ExpenseChartProps {
  data: DailyExpense[];
  totalBalance?: number;
}

export default function ExpenseChart({ data, totalBalance }: ExpenseChartProps) {
  const formatYAxis = (tickItem: number) => {
    return `${tickItem / 1000}k`;
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-gray-100 ring-1 ring-black/5 min-w-[200px]">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Día {label}, Junio 2026</p>
          <div className="space-y-3">
            {payload.map((p: any, i: number) => {
              const translatedName = p.name === 'amount' ? 'Gastos' : 
                                   p.name === 'income' ? 'Ingresos' : 
                                   p.name === 'savings' ? 'Ahorros' : p.name;
              return (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color || p.fill }} />
                    <span className="text-[10px] font-bold text-gray-500 uppercase">{translatedName}</span>
                  </div>
                  <span className="text-xs font-black text-gray-900">
                    {new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(p.value)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    return null;
  };

  // Mock extended data for bars
  const chartData = data.map(d => ({
    ...d,
    income: Math.random() * 20000 + 5000,
    savings: Math.random() * 10000 + 2000,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Resumen de balance</p>
          <h3 className="text-4xl font-black text-gray-900">
            {new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(totalBalance || 0)}
          </h3>
          <p className="text-[10px] font-bold text-gray-300 uppercase tracking-tighter mt-1">Resumen de balance</p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 text-[10px] font-bold text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
            <span>7d</span>
            <ChevronDown className="w-3 h-3" />
          </button>
          <div className="flex items-center space-x-2 bg-gray-50 p-1.5 rounded-xl border border-gray-100">
            <button className="p-2 bg-white shadow-sm border border-gray-100 rounded-lg text-blue-600">
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors">
              <LineChart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="h-[300px] w-full mt-auto relative">
        <div className="absolute top-0 right-0 flex items-center space-x-4 z-10">
          <div className="flex items-center space-x-1.5">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Ahorros</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Ingresos</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <div className="w-2 h-2 rounded-full bg-orange-500" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Gastos</span>
          </div>
        </div>

        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 40, right: 10, left: -20, bottom: 20 }}>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 10, fontWeight: 700 }}
              interval={2}
              dy={15}
              label={{ value: 'Días del mes (Junio)', position: 'bottom', offset: 0, fontSize: 10, fontWeight: 800, fill: '#94a3b8' }}
              tickFormatter={(val) => {
                const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
                return days[val % 7];
              }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 10, fontWeight: 700 }}
              tickFormatter={formatYAxis}
              width={40}
            />
            <Tooltip 
              content={<CustomTooltip />} 
              cursor={{ stroke: '#f1f5f9', strokeWidth: 2 }}
              animationDuration={200}
            />
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            
            <Bar dataKey="income" barSize={40} radius={[4, 4, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index % 3 === 0 ? "#f1f5f9" : "transparent"} />
              ))}
            </Bar>

            <Area
              type="monotone"
              dataKey="amount"
              stroke="#3b82f6"
              strokeWidth={4}
              fillOpacity={0.1}
              fill="#3b82f6"
              animationDuration={1500}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
