import { Plus, Target, Plane, Car, Home } from "lucide-react";

interface GoalProps {
  label: string;
  current: number;
  target: number;
  color: string;
  icon: any;
  time?: string;
}

function Goal({ label, current, target, color, icon: Icon, time }: GoalProps) {
  const percentage = (current / target) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-500">
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-black text-gray-900">{label}</p>
            {time && <p className="text-[10px] font-bold text-gray-400">{time}</p>}
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black text-gray-900">${current.toLocaleString()} <span className="text-gray-300">/ ${target.toLocaleString()}</span></p>
        </div>
      </div>
      <div className="w-full h-1.5 bg-gray-50 rounded-full overflow-hidden">
        <div 
          className={`h-full ${color} rounded-full transition-all duration-1000`} 
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default function GoalTracker() {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <h4 className="text-sm font-black text-gray-900 uppercase tracking-widest">Seguimiento de metas</h4>
        <button className="flex items-center space-x-1.5 text-[10px] font-black text-blue-600 bg-blue-50 px-2.5 py-1.5 rounded-lg border border-blue-100 hover:bg-blue-100 transition-colors">
          <Plus className="w-3 h-3" />
          <span>Agregar metas</span>
        </button>
      </div>

      <div className="space-y-8 flex-1">
        <div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Este año</p>
          <Goal 
            label="Reserva" 
            current={0} 
            target={10000} 
            color="bg-emerald-500" 
            icon={Target} 
            time="Empieza a ahorrar ahora"
          />
        </div>

        <div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Largo plazo</p>
          <div className="space-y-6">
            <Goal 
              label="Viajes" 
              current={0} 
              target={4000} 
              color="bg-orange-500" 
              icon={Plane} 
              time="Empieza a ahorrar ahora"
            />
            <Goal 
              label="Carro" 
              current={0} 
              target={20000} 
              color="bg-blue-500" 
              icon={Car} 
              time="Empieza a ahorrar ahora"
            />
            <Goal 
              label="Vivienda / Finca raíz" 
              current={0} 
              target={70000} 
              color="bg-gray-900" 
              icon={Home} 
              time="Empieza a ahorrar ahora"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
