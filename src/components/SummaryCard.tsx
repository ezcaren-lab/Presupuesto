import { useState } from "react";
import { motion } from "motion/react";
import { TrendingUp, TrendingDown, Edit2, Check } from "lucide-react";
import { BudgetSummary } from "../types";
import { cn } from "../lib/utils";

interface SummaryCardProps {
  summary: BudgetSummary;
  onBudgetChange: (newBudget: number) => void;
}

export default function SummaryCard({ summary, onBudgetChange }: SummaryCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempBudget, setTempBudget] = useState(summary.monthlyBudget.toString());

  const handleBudgetSubmit = () => {
    const val = parseFloat(tempBudget);
    if (!isNaN(val) && val > 0) {
      onBudgetChange(val);
      setIsEditing(false);
    }
  };

  const isPositive = summary.availableBalance >= 0;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    }).format(val);
  };

  const metrics = [
    {
      label: "Presupuesto mensual",
      value: summary.monthlyBudget,
      editable: true,
      trend: "+5.1%",
      trendColor: "text-emerald-600",
      trendBg: "bg-emerald-50",
      trendIcon: TrendingUp
    },
    {
      label: "Total Gastado",
      value: summary.totalSpent,
      trend: "+15.6%",
      trendColor: "text-red-600",
      trendBg: "bg-red-50",
      trendIcon: TrendingDown
    },
    {
      label: "Saldo disponible",
      value: summary.availableBalance,
      status: true,
      trend: "+20.7%",
      trendColor: "text-emerald-600",
      trendBg: "bg-emerald-50",
      trendIcon: TrendingUp
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
      {metrics.map((m, i) => (
        <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col justify-between space-y-4 group relative overflow-hidden">
          <div className="flex justify-between items-center relative z-10">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{m.label}</p>
            {m.editable && !isEditing && (
              <button 
                onClick={() => setIsEditing(true)}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-gray-50 rounded-lg"
              >
                <Edit2 className="w-3.5 h-3.5 text-gray-400" />
              </button>
            )}
            {m.editable && isEditing && (
              <button 
                onClick={handleBudgetSubmit}
                className="p-1.5 bg-blue-50 text-blue-600 rounded-lg"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="relative z-10">
            {m.editable && isEditing ? (
              <div className="flex items-center">
                <span className="text-3xl font-black text-gray-300 mr-1">$</span>
                <input 
                  autoFocus
                  type="number"
                  value={tempBudget}
                  onChange={(e) => setTempBudget(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleBudgetSubmit()}
                  className="text-3xl font-black text-gray-900 w-full focus:outline-none bg-transparent border-b-2 border-blue-500 pb-1"
                />
              </div>
            ) : (
              <p className={cn(
                "text-3xl font-black tracking-tight",
                m.status && (isPositive ? "text-gray-900" : "text-red-600"),
                !m.status && "text-gray-900"
              )}>
                {formatCurrency(m.value)}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center space-x-2">
              <div className={cn(
                "flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-black",
                m.trendColor,
                m.trendBg
              )}>
                <m.trendIcon className="w-3 h-3 mr-0.5" />
                {m.trend}
              </div>
            </div>
            
            {m.status && (
              <span className={cn(
                "text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-lg",
                isPositive ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600 animate-pulse"
              )}>
                {isPositive ? "Balance positivo" : "Balance negativo"}
              </span>
            )}
          </div>
          
          {/* Subtle background decoration */}
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-gray-50 rounded-full opacity-50 z-0" />
        </div>
      ))}
    </div>
  );
}
