import { motion } from "motion/react";

export default function FinancialHealth() {
  const percentage = 0;
  const radius = 60;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col items-center text-center h-full">
      <div className="w-full flex justify-between items-center mb-8">
        <h4 className="text-sm font-black text-gray-900 uppercase tracking-widest">Salud financiera</h4>
        <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-lg">30d</span>
      </div>

      <div className="relative flex items-center justify-center mb-6">
        <svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
          <circle
            stroke="#f3f4f6"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          <motion.circle
            stroke="#10b981"
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={circumference + " " + circumference}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-black text-gray-900 leading-none">{percentage}%</span>
          <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest mt-1">Excelente</span>
        </div>
      </div>

      <p className="text-[10px] font-bold text-gray-400 mb-6 leading-relaxed">
        Del ingreso mensual ahorrado.
      </p>

      <div className="w-full pt-6 border-t border-gray-50 text-left">
        <p className="text-[10px] font-bold text-gray-500 leading-relaxed">
          Basado en métricas de transacciones de los últimos 30 días.
        </p>
      </div>
    </div>
  );
}
