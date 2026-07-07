import { motion } from "motion/react";
import { Utensils, Bus, Zap, ShoppingBag, Film, ChevronDown, Inbox, Plus, Laptop, Briefcase, Coffee, Music, Wallet, DollarSign } from "lucide-react";
import { Transaction } from "../types";
import { cn } from "../lib/utils";

const iconMap: Record<string, any> = {
  Utensils: { icon: Coffee, color: "bg-orange-100 text-orange-600" },
  Bus: { icon: Bus, color: "bg-blue-100 text-blue-600" },
  Zap: { icon: Zap, color: "bg-yellow-100 text-yellow-600" },
  ShoppingBag: { icon: Laptop, color: "bg-gray-100 text-gray-900" },
  Film: { icon: Music, color: "bg-purple-100 text-purple-600" },
  Dividend: { icon: DollarSign, color: "bg-[#70AE35]/10 text-[#70AE35]" },
};

interface RecentMovementsProps {
  transactions: Transaction[];
  onViewAll: () => void;
  onViewDetail: (transaction: Transaction) => void;
  limit?: number;
  onRegisterFirst?: () => void;
}

export default function RecentMovements({ transactions, onViewAll, onViewDetail, limit = 5, onRegisterFirst }: RecentMovementsProps) {
  const displayTransactions = transactions.slice(0, limit);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    }).format(val);
  };

  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 mb-6">
          <Inbox className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-black text-gray-900 mb-2">Tus gastos van a vivir aquí</h3>
        <p className="text-sm font-bold text-gray-400 mb-8 max-w-[250px] leading-relaxed">
          cada vez que pagues algo, lo registras y aparece en esta lista
        </p>
        {onRegisterFirst && (
          <button 
            onClick={onRegisterFirst}
            className="flex items-center space-x-2 bg-gray-900 text-white px-6 py-3 rounded-2xl font-black text-sm hover:scale-105 active:scale-95 transition-all shadow-lg shadow-gray-200"
          >
            <Plus className="w-4 h-4" />
            <span>Registrar gasto</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Movimiento</span>
        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Valor</span>
      </div>

      <div className="space-y-3">
        {displayTransactions.map((tx, index) => {
          const config = tx.type === "income" 
            ? iconMap.Dividend 
            : (iconMap[tx.icon] || iconMap.Utensils);
          const Icon = config.icon;
          const isIncome = tx.type === "income";
          
          return (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onViewDetail(tx)}
              className="flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center space-x-4">
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110", config.color)}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-black text-gray-900 line-clamp-1">{tx.description || tx.category}</p>
                  <p className="text-[10px] font-bold text-gray-400">
                    {new Date(tx.date).toLocaleDateString("es-CO", {
                      day: "numeric",
                      month: "short",
                    })} • {tx.type === "income" ? "Ingreso" : "Gasto"}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={cn(
                  "text-xs font-black",
                  isIncome ? "text-[#70AE35]" : "text-purple-600"
                )}>
                  {isIncome ? "+" : "-"} {formatCurrency(tx.amount)}
                </p>
                <p className={cn(
                  "text-[8px] font-black uppercase tracking-tighter opacity-60",
                  isIncome ? "text-[#70AE35]" : "text-purple-500"
                )}>
                  {isIncome ? "Recibido" : "Pagado"}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
