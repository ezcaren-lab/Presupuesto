import { motion } from "motion/react";
import { Plus, MoreHorizontal, Send, RefreshCw, History, ArrowUpRight } from "lucide-react";

export default function DebitCard() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-black text-gray-900">My card</h4>
        <button className="flex items-center space-x-1 text-[10px] font-black text-gray-400 hover:text-gray-900 transition-colors">
          <Plus className="w-3 h-3" />
          <span>Add card</span>
        </button>
      </div>

      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative bg-gradient-to-br from-[#10b981] to-[#059669] rounded-[2rem] p-8 text-white shadow-2xl overflow-hidden aspect-[1.6/1] flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Debit card</p>
              <div className="w-12 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <div className="w-8 h-5 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-sm opacity-80" />
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-black italic tracking-tighter">VISA</p>
            </div>
          </div>

          <div>
            <p className="text-xl font-mono tracking-[0.2em] mb-4">•••• •••• •••• 7890</p>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[8px] font-bold text-white/50 uppercase tracking-widest mb-1">Card holder</p>
                <p className="text-xs font-bold tracking-wide">MICHAEL JOHNSON</p>
              </div>
              <div className="text-right">
                <p className="text-[8px] font-bold text-white/50 uppercase tracking-widest mb-1">Expires</p>
                <p className="text-xs font-bold">03/30</p>
              </div>
            </div>
          </div>

          {/* Decorative pattern */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl" />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: ArrowUpRight, label: "Top up" },
          { icon: Send, label: "Send" },
          { icon: RefreshCw, label: "Request" },
          { icon: History, label: "History" }
        ].map((action, i) => (
          <button key={i} className="flex flex-col items-center space-y-2 group">
            <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center text-gray-500 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-300">
              <action.icon className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold text-gray-400 group-hover:text-gray-900">{action.label}</span>
          </button>
        ))}
        <button className="flex flex-col items-center space-y-2 group">
          <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center text-gray-400">
            <MoreHorizontal className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold text-gray-400">More</span>
        </button>
      </div>
    </div>
  );
}
