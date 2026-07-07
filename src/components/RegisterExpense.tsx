import { useState } from "react";
import { motion } from "motion/react";
import { X, Utensils, Bus, Zap, ShoppingBag, Film, CheckCircle2 } from "lucide-react";
import { Transaction } from "../types";
import { cn } from "../lib/utils";

interface RegisterExpenseProps {
  onClose: () => void;
  onSave: (expense: Omit<Transaction, "id">) => void;
}

const CATEGORIES = [
  { id: "Alimentación", icon: "Utensils", label: "Alimentación" },
  { id: "Transporte", icon: "Bus", label: "Transporte" },
  { id: "Servicios públicos", icon: "Zap", label: "Servicios" },
  { id: "Ropa y compras", icon: "ShoppingBag", label: "Compras" },
  { id: "Entretenimiento", icon: "Film", label: "Ocio" },
];

export default function RegisterExpense({ onClose, onSave }: RegisterExpenseProps) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [description, setDescription] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    const numAmount = parseFloat(amount.replace(/\D/g, ""));
    if (isNaN(numAmount) || numAmount <= 0) return;

    setShowSuccess(true);
    setTimeout(() => {
      onSave({
        amount: numAmount,
        category: category.label,
        type: "expense",
        icon: category.icon,
        date: new Date().toISOString().split("T")[0],
        time: new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" }),
        description: description || `Gasto en ${category.label}`,
      });
    }, 1000);
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-[2.5rem] p-12 text-center max-w-sm w-full shadow-2xl"
        >
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-black text-gray-900 mb-2">¡Gasto registrado!</h3>
          <p className="text-gray-500 text-sm font-medium">Tu presupuesto se ha actualizado automáticamente.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden"
      >
        <div className="p-8 flex items-center justify-between border-b border-gray-100">
          <h2 className="text-xl font-black text-gray-900">Nuevo Gasto</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-full transition-colors text-gray-400">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 space-y-8">
          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-4">¿Cuánto pagaste?</label>
            <div className="relative">
              <span className="absolute left-0 top-1/2 -translate-y-1/2 text-4xl font-black text-gray-400">$</span>
              <input 
                autoFocus
                type="text"
                value={amount}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "");
                  setAmount(val ? new Intl.NumberFormat("es-CO").format(parseInt(val)) : "");
                }}
                placeholder="0"
                className="w-full pl-8 py-2 text-5xl font-black text-gray-900 focus:outline-none placeholder:text-gray-100"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-4">Categoría</label>
            <div className="flex flex-wrap gap-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "px-4 py-2.5 rounded-2xl text-xs font-bold transition-all border",
                    category.id === cat.id 
                      ? "bg-gray-900 text-white border-gray-900 shadow-lg shadow-gray-200" 
                      : "bg-white text-gray-500 border-gray-100 hover:border-gray-200"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-4">Descripción (Opcional)</label>
            <input 
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ej. Almuerzo con el equipo"
              className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>

          <button 
            onClick={handleSave}
            disabled={!amount}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-5 rounded-[1.5rem] font-black text-lg transition-all shadow-xl shadow-purple-200 disabled:opacity-50 disabled:shadow-none"
          >
            Guardar Gasto
          </button>
        </div>
      </motion.div>
    </div>
  );
}
