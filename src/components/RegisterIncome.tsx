import { useState } from "react";
import { motion } from "motion/react";
import { X, CheckCircle2, DollarSign, Calendar, CreditCard, FileText, ChevronDown } from "lucide-react";
import { Transaction } from "../types";
import { cn } from "../lib/utils";

interface RegisterIncomeProps {
  onClose: () => void;
  onSave: (income: Omit<Transaction, "id">) => void;
}

const CATEGORIES = [
  { id: "Salario", label: "Salario" },
  { id: "Trabajo independiente", label: "Trabajo independiente" },
  { id: "Negocio", label: "Negocio" },
  { id: "Inversiones", label: "Inversiones" },
  { id: "Regalo", label: "Regalo" },
  { id: "Bonificación", label: "Bonificación" },
  { id: "Reembolso", label: "Reembolso" },
  { id: "Otro", label: "Otro" },
];

const PAYMENT_METHODS = [
  "Efectivo",
  "Cuenta bancaria",
  "Nequi",
  "Daviplata",
  "Tarjeta",
  "Otro"
];

export default function RegisterIncome({ onClose, onSave }: RegisterIncomeProps) {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0].label);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [observations, setObservations] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const formatCOP = (val: string) => {
    const num = val.replace(/\D/g, "");
    if (!num) return "";
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    }).format(parseInt(num));
  };

  const handleSave = () => {
    const numAmount = parseFloat(amount.replace(/\D/g, ""));
    if (isNaN(numAmount) || numAmount <= 0) return;

    setShowSuccess(true);
    setTimeout(() => {
      onSave({
        amount: numAmount,
        category,
        type: "income",
        icon: "Dividend",
        date,
        time: new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" }),
        description: description || category,
        paymentMethod,
        observations
      });
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-md">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-[3rem] p-12 text-center max-w-sm w-full shadow-2xl border border-gray-100"
        >
          <div className="w-20 h-20 bg-[#70AE35]/10 text-[#70AE35] rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-black text-gray-900 mb-2">✅ Ingreso registrado</h3>
          <p className="text-gray-500 text-sm font-medium">El saldo disponible se ha actualizado.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-md overflow-y-auto">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        className="bg-[#f9fafb] rounded-[3rem] w-full max-w-2xl shadow-2xl border border-gray-100 my-8"
      >
        <div className="p-8 bg-white flex items-center justify-between border-b border-gray-100 sticky top-0 z-10">
          <div>
            <h2 className="text-xl font-black text-gray-900">Registrar Nuevo Ingreso</h2>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Suma dinero a tu presupuesto</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-full transition-colors text-gray-400">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 space-y-8">
          <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-4">💰 Valor del ingreso</label>
            <div className="relative">
              <input 
                autoFocus
                type="text"
                value={formatCOP(amount)}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "");
                  setAmount(val);
                }}
                placeholder="$0"
                className="w-full py-2 text-4xl font-black text-[#70AE35] focus:outline-none placeholder:text-gray-100 bg-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-4 flex items-center">
                <FileText className="w-3 h-3 mr-2" /> 📝 Descripción
              </label>
              <input 
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ej. Salario, Freelance..."
                className="w-full text-sm font-bold text-gray-900 focus:outline-none bg-transparent"
              />
            </div>
            <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-4 flex items-center">
                <Calendar className="w-3 h-3 mr-2" /> 📅 Fecha
              </label>
              <input 
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full text-sm font-bold text-gray-900 focus:outline-none bg-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm relative group">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-4">📂 Categoría</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full text-sm font-bold text-gray-900 focus:outline-none bg-transparent appearance-none cursor-pointer"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.label}>{cat.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-6 bottom-7 w-4 h-4 text-gray-300 pointer-events-none group-hover:text-gray-900 transition-colors" />
            </div>
            <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm relative group">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-4 flex items-center">
                <CreditCard className="w-3 h-3 mr-2" /> 🏦 Medio de pago
              </label>
              <select 
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full text-sm font-bold text-gray-900 focus:outline-none bg-transparent appearance-none cursor-pointer"
              >
                {PAYMENT_METHODS.map(method => (
                  <option key={method} value={method}>{method}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-6 bottom-7 w-4 h-4 text-gray-300 pointer-events-none group-hover:text-gray-900 transition-colors" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-4">📝 Observaciones (Opcional)</label>
            <textarea 
              rows={3}
              value={observations}
              onChange={(e) => setObservations(e.target.value)}
              placeholder="Detalles adicionales sobre este ingreso..."
              className="w-full text-sm font-bold text-gray-900 focus:outline-none bg-transparent resize-none"
            />
          </div>

          <div className="flex flex-col md:flex-row gap-4 pt-4">
            <button 
              onClick={handleSave}
              disabled={!amount}
              className="flex-1 bg-[#70AE35] hover:opacity-90 text-white py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-[#70AE35]/20 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:shadow-none"
            >
              <span>Guardar ingreso</span>
            </button>
            <button 
              onClick={onClose}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-500 py-5 rounded-2xl font-black text-lg transition-all"
            >
              Cancelar
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
