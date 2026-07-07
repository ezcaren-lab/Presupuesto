/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import TopNav from "./components/TopNav";
import SummaryCard from "./components/SummaryCard";
import ExpenseChart from "./components/ExpenseChart";
import RecentMovements from "./components/RecentMovements";
import ProgressBar from "./components/ProgressBar";
import RegisterExpense from "./components/RegisterExpense";
import ExpenseDetail from "./components/ExpenseDetail";
import FinancialHealth from "./components/FinancialHealth";
import GoalTracker from "./components/GoalTracker";
import CostAnalysis from "./components/CostAnalysis";
import DebitCard from "./components/DebitCard";
import QuickPayment from "./components/QuickPayment";
import { MOCK_SUMMARY, MOCK_EXPENSES, MOCK_DAILY_CHART } from "./mockData";
import { ArrowRight, Plus, X, ChevronDown, Sparkles } from "lucide-react";
import { Transaction } from "./types";
import RegisterIncome from "./components/RegisterIncome";
import AssistantDrawer from "./components/AssistantDrawer";

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedExpense, setSelectedExpense] = useState<Transaction | null>(null);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isIncomeOpen, setIsIncomeOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [monthlyBudget, setMonthlyBudget] = useState(0);

  const isEmpty = transactions.length === 0;

  const budgetSummary = useMemo(() => {
    const totalSpent = transactions.filter(t => t.type === "expense").reduce((sum, e) => sum + e.amount, 0);
    const totalIncome = transactions.filter(t => t.type === "income").reduce((sum, i) => sum + i.amount, 0);
    const availableBalance = (monthlyBudget + totalIncome) - totalSpent;
    return {
      monthlyBudget,
      totalIncome,
      totalSpent,
      availableBalance,
      spentPercentage: (monthlyBudget + totalIncome) > 0 ? (totalSpent / (monthlyBudget + totalIncome)) * 100 : 0
    };
  }, [transactions, monthlyBudget]);

  const handleSaveTransaction = (newTransaction: Omit<Transaction, "id">) => {
    const transactionWithId: Transaction = {
      ...newTransaction,
      id: Math.random().toString(36).substr(2, 9)
    };
    setTransactions([transactionWithId, ...transactions]);
    setIsRegisterOpen(false);
    setIsIncomeOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#f9fafb] text-gray-900 font-sans overflow-hidden">
      <div className="flex-1 flex flex-col min-w-0">
        <TopNav 
          onOpenAssistant={() => setIsAssistantOpen(true)}
          onGoToDashboard={() => setIsHistoryOpen(false)}
          onGoToMovements={() => setIsHistoryOpen(true)}
        />
        
        <main className="flex-1 overflow-y-auto">
          <div className="p-8 max-w-[1600px] mx-auto space-y-8 pb-20">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
              
              {/* Main Content Area (8/12) */}
              <div className="xl:col-span-8 space-y-8">
                
                {isEmpty ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-[3rem] p-12 md:p-20 shadow-sm border border-gray-100 flex flex-col items-center text-center justify-center min-h-[500px]"
                  >
                    <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-[2.5rem] flex items-center justify-center mb-8">
                      <Plus className="w-12 h-12" />
                    </div>
                    <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tighter">Aún no hay gastos este mes</h2>
                    <p className="text-lg font-bold text-gray-400 mb-10 max-w-md leading-relaxed">
                      Registra el primero y empieza a ver en qué se va la plata
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                      <button 
                        onClick={() => setIsIncomeOpen(true)}
                        className="flex-1 bg-[#70AE35] text-white px-8 py-5 rounded-[2rem] font-black text-lg hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#70AE35]/20 flex items-center justify-center space-x-2"
                      >
                        <Plus className="w-6 h-6" />
                        <span>Registrar Ingreso</span>
                      </button>
                      <button 
                        onClick={() => setIsRegisterOpen(true)}
                        className="flex-1 bg-purple-600 text-white px-8 py-5 rounded-[2rem] font-black text-lg hover:scale-105 active:scale-95 transition-all shadow-xl shadow-purple-200 flex items-center justify-center space-x-2"
                      >
                        <Plus className="w-6 h-6" />
                        <span>Registrar Gasto</span>
                      </button>
                    </div>
                    <button 
                      onClick={() => setIsAssistantOpen(true)}
                      className="mt-6 flex items-center space-x-3 text-gray-400 hover:text-gray-900 font-black text-sm uppercase tracking-widest transition-colors"
                    >
                      <Sparkles className="w-4 h-4 text-[#70AE35]" />
                      <span>O usa el Asistente IA</span>
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <SummaryCard 
                      summary={budgetSummary} 
                      onBudgetChange={setMonthlyBudget}
                    />

                    <div className="flex flex-col items-center space-y-6 pt-8 pb-4">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] opacity-60">Acciones rápidas</p>
                      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl">
                        <button 
                          onClick={() => setIsIncomeOpen(true)}
                          className="flex-1 bg-[#70AE35] text-white py-4 px-6 rounded-[1.5rem] font-black text-sm flex items-center justify-center space-x-3 hover:scale-[1.02] hover:shadow-xl hover:shadow-[#70AE35]/20 active:scale-95 transition-all shadow-lg shadow-gray-100"
                        >
                          <div className="bg-white/20 p-1.5 rounded-lg">
                            <Plus className="w-4 h-4" />
                          </div>
                          <span>Registrar ingreso</span>
                        </button>
                        <button 
                          onClick={() => setIsRegisterOpen(true)}
                          className="flex-1 bg-purple-600 text-white py-4 px-6 rounded-[1.5rem] font-black text-sm flex items-center justify-center space-x-3 hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-200 active:scale-95 transition-all shadow-lg shadow-gray-100"
                        >
                          <div className="bg-white/20 p-1.5 rounded-lg">
                            <Plus className="w-4 h-4" />
                          </div>
                          <span>Registrar gasto</span>
                        </button>
                        <button 
                          onClick={() => setIsAssistantOpen(true)}
                          className="flex-none bg-gray-900 text-white py-4 px-8 rounded-[1.5rem] font-black text-sm flex items-center justify-center space-x-3 hover:scale-[1.02] hover:shadow-xl hover:shadow-gray-200 active:scale-95 transition-all shadow-lg"
                        >
                          <Sparkles className="w-4 h-4 text-[#70AE35]" />
                          <span>Asistente IA</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
                      <ExpenseChart 
                        data={MOCK_DAILY_CHART} 
                        totalBalance={budgetSummary.availableBalance}
                      />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <ProgressBar 
                        percentage={budgetSummary.spentPercentage} 
                        total={budgetSummary.monthlyBudget + budgetSummary.totalIncome}
                        spent={budgetSummary.totalSpent}
                      />
                      
                      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col relative overflow-hidden">
                        <div className="flex justify-between items-start mb-6">
                          <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest max-w-[250px]">
                            Optimiza tu presupuesto con estos consejos
                          </h3>
                        </div>
                        <p className="text-xs text-gray-400 font-bold leading-relaxed mb-8 max-w-[300px]">
                          Prepárate para la temporada de impuestos ahorrando un 10-15% para deducciones.
                        </p>
                        <button className="flex items-center space-x-2 text-blue-600 text-xs font-black group uppercase tracking-widest mt-auto">
                          <span>Leer más</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <div className="absolute right-0 bottom-0 p-8 opacity-10">
                          <div className="grid grid-cols-4 gap-2">
                            {Array.from({ length: 16 }).map((_, i) => (
                              <div key={i} className="w-4 h-4 bg-blue-600 rounded-sm" />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      <CostAnalysis />
                      <FinancialHealth />
                      <GoalTracker />
                    </div>
                  </>
                )}
              </div>

              <div className="xl:col-span-4 space-y-8 sticky top-0">
                <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-8">
                    <h4 className="text-sm font-black text-gray-900 uppercase tracking-widest">Historial de transacciones</h4>
                    {!isEmpty && (
                      <button 
                        onClick={() => setIsHistoryOpen(true)}
                        className="flex items-center space-x-1.5 text-[10px] font-bold text-blue-600 hover:text-blue-700 transition-colors bg-blue-50 px-2 py-1 rounded-lg border border-blue-100"
                      >
                        <span>Ver todo</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                  <RecentMovements 
                    transactions={transactions} 
                    onViewAll={() => setIsHistoryOpen(true)}
                    onViewDetail={setSelectedExpense}
                    limit={5}
                    onRegisterFirst={() => setIsRegisterOpen(true)}
                  />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <AnimatePresence>
        {isRegisterOpen && (
          <RegisterExpense 
            onClose={() => setIsRegisterOpen(false)} 
            onSave={handleSaveTransaction}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isIncomeOpen && (
          <RegisterIncome 
            onClose={() => setIsIncomeOpen(false)} 
            onSave={handleSaveTransaction}
          />
        )}
      </AnimatePresence>

      <AssistantDrawer 
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        onRegisterTransaction={handleSaveTransaction}
        userContext={{
          userName: "",
          availableBalance: budgetSummary.availableBalance,
          currentDate: new Date().toLocaleDateString("es-CO")
        }}
      />

      <AnimatePresence>
        {isHistoryOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-12 bg-gray-900/60 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#f9fafb] w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-[3rem] shadow-2xl flex flex-col"
            >
              <div className="p-8 md:p-10 flex items-center justify-between border-b border-gray-100 bg-white">
                <div>
                  <h2 className="text-3xl font-black text-gray-900">Historial completo</h2>
                  <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-widest">Todos tus movimientos de Junio 2026</p>
                </div>
                <button 
                  onClick={() => setIsHistoryOpen(false)}
                  className="p-3 hover:bg-gray-50 rounded-full transition-colors text-gray-400 border border-gray-100"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-8 md:p-10">
                <RecentMovements 
                  transactions={transactions} 
                  onViewAll={() => {}}
                  onViewDetail={setSelectedExpense}
                  limit={100}
                  onRegisterFirst={() => {
                    setIsHistoryOpen(false);
                    setIsRegisterOpen(true);
                  }}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedExpense && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-md">
            <div className="w-full max-w-2xl">
              <ExpenseDetail 
                expense={selectedExpense} 
                onBack={() => setSelectedExpense(null)} 
              />
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

