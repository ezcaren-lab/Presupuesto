import { motion } from "motion/react";
import { Edit3 } from "lucide-react";
import { formatCurrency } from "../lib/utils";

interface ProgressBarProps {
  percentage: number;
  total: number;
  spent: number;
}

export default function ProgressBar({ percentage, total, spent }: ProgressBarProps) {
  const formatCompact = (val: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 h-full flex flex-col justify-between">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest">Límite de gasto mensual</h3>
          <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-tighter">Cuentas vinculadas</p>
        </div>
        <button className="p-2 text-gray-300 hover:text-gray-900 transition-colors">
          <Edit3 className="w-4 h-4" />
        </button>
      </div>

      <div className="relative pt-4">
        <div className="w-full h-3 bg-gray-50 rounded-full overflow-hidden border border-gray-100">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(percentage, 100)}%` }}
            transition={{ duration: 1.5, ease: "circOut" }}
            className="h-full bg-blue-600 shadow-lg shadow-blue-500/20"
          />
        </div>
        {/* Pointer indicator if needed, but the mockup is simple */}
      </div>

      <div className="mt-8 flex justify-between items-center">
        <p className="text-xs font-black text-gray-900">{formatCompact(spent)}</p>
        <p className="text-xs font-bold text-gray-300">{formatCompact(total)}</p>
      </div>
    </div>
  );
}
