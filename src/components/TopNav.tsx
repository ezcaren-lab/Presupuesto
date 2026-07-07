import { Bell, Settings, Sparkles, LayoutDashboard, History } from "lucide-react";

interface TopNavProps {
  onOpenAssistant: () => void;
  onGoToDashboard: () => void;
  onGoToMovements: () => void;
}

export default function TopNav({ onOpenAssistant, onGoToDashboard, onGoToMovements }: TopNavProps) {
  return (
    <header className="h-20 border-b border-gray-100 bg-white sticky top-0 z-[100] px-10 flex items-center justify-between">
      <div className="flex items-center space-x-12">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={onGoToDashboard}>
          <div className="w-10 h-10 bg-[#70AE35] rounded-xl flex items-center justify-center shadow-lg shadow-[#70AE35]/20">
            <span className="text-white font-black text-xl">M</span>
          </div>
          <div className="hidden lg:block">
            <h1 className="text-sm font-black text-gray-900 tracking-tight leading-none uppercase">Mi Presupuesto</h1>
            <p className="text-[10px] font-bold text-[#70AE35] uppercase tracking-widest mt-1">Mensual</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-2">
          <button 
            onClick={onGoToDashboard}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-black text-gray-900 hover:bg-gray-50 transition-all"
          >
            <LayoutDashboard className="w-4 h-4 text-[#70AE35]" />
            <span>Dashboard</span>
          </button>
          <button 
            onClick={onGoToMovements}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-black text-gray-900 hover:bg-gray-50 transition-all"
          >
            <History className="w-4 h-4 text-[#70AE35]" />
            <span>Movimientos</span>
          </button>
          <button 
            onClick={onOpenAssistant}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-black bg-[#70AE35] text-white shadow-lg shadow-[#70AE35]/20 hover:scale-105 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Asistente IA</span>
          </button>
        </nav>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <button className="p-2.5 text-gray-400 hover:bg-gray-50 rounded-xl transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#70AE35] rounded-full border-2 border-white" />
          </button>
          <button className="p-2.5 text-gray-400 hover:bg-gray-50 rounded-xl transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
