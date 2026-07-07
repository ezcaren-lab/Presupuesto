import { motion } from "motion/react";
import { 
  ArrowLeft, 
  Edit3, 
  Utensils, 
  Bus, 
  Zap, 
  ShoppingBag, 
  Film, 
  Calendar, 
  Clock, 
  Tag,
  Trash2,
  DollarSign,
  CreditCard,
  FileText
} from "lucide-react";
import { Transaction } from "../types";
import { formatCurrency } from "../lib/utils";

const iconMap: Record<string, any> = { 
  Utensils, 
  Bus, 
  Zap, 
  ShoppingBag, 
  Film, 
  Dividend: DollarSign 
};

interface ExpenseDetailProps {
  expense: Transaction | null;
  onBack: () => void;
}

export default function ExpenseDetail({ expense, onBack }: ExpenseDetailProps) {
  if (!expense) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center p-12 text-center h-full min-h-[400px]"
      >
        <p className="text-gray-400 font-medium text-sm">
          Selecciona un gasto en Movimientos para ver el detalle
        </p>
      </motion.div>
    );
  }

  const Icon = iconMap[expense.icon] || (expense.type === "income" ? DollarSign : Utensils);
  const isIncome = expense.type === "income";

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-2xl mx-auto space-y-8"
    >
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver</span>
        </button>
        <div className="flex items-center space-x-2">
          <button className="p-2.5 text-gray-400 hover:text-gray-900 transition-colors bg-white border border-gray-100 rounded-xl">
            <Edit3 className="w-5 h-5" />
          </button>
          <button className="p-2.5 text-red-400 hover:text-red-600 transition-colors bg-white border border-gray-100 rounded-xl">
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100 overflow-hidden relative">
        <div className="flex flex-col items-center text-center mb-10 relative z-10">
          <div className={cn(
            "w-20 h-20 rounded-[1.5rem] flex items-center justify-center mb-6 shadow-xl shadow-gray-200",
            isIncome ? "bg-[#70AE35] text-white" : "bg-purple-600 text-white"
          )}>
            <Icon className="w-10 h-10" />
          </div>
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">{expense.category}</h2>
          <p className={cn(
            "text-5xl font-black",
            isIncome ? "text-[#70AE35]" : "text-gray-900"
          )}>
            {isIncome ? "+" : "-"} {formatCurrency(expense.amount).split(" ")[0]}
            <span className="text-xl font-bold text-gray-400 ml-2">COP</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-gray-50 pt-10 relative z-10">
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="p-2 bg-gray-50 rounded-lg text-gray-400">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Fecha</p>
                <p className="text-sm font-bold text-gray-900">
                  {new Date(expense.date).toLocaleDateString("es-CO", { 
                    day: "numeric", 
                    month: "long", 
                    year: "numeric" 
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="p-2 bg-gray-50 rounded-lg text-gray-400">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Hora</p>
                <p className="text-sm font-bold text-gray-900">{expense.time || "14:30"}</p>
              </div>
            </div>

            {expense.paymentMethod && (
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-gray-50 rounded-lg text-gray-400">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Medio de pago</p>
                  <p className="text-sm font-bold text-gray-900">{expense.paymentMethod}</p>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="p-2 bg-gray-50 rounded-lg text-gray-400">
                <Tag className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Descripción</p>
                <p className="text-sm font-bold text-gray-900 leading-relaxed">
                  {expense.description || "Sin descripción adicional"}
                </p>
              </div>
            </div>

            {expense.observations && (
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-gray-50 rounded-lg text-gray-400">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Observaciones</p>
                  <p className="text-sm font-bold text-gray-900 leading-relaxed">
                    {expense.observations}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Decorative background circle */}
        <div className={cn(
          "absolute -right-20 -bottom-20 w-64 h-64 rounded-full opacity-5",
          isIncome ? "bg-[#70AE35]" : "bg-purple-600"
        )} />
      </div>
    </motion.div>
  );
}
