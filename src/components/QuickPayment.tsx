import { MoreVertical } from "lucide-react";

export default function QuickPayment() {
  const contacts = [
    { name: "Davis", seed: "Davis" },
    { name: "Elli", seed: "Elli" },
    { name: "Leo", seed: "Leo" },
    { name: "Amanda", seed: "Amanda" },
    { name: "Ann", seed: "Ann" },
    { name: "Sin", seed: "Sin" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-black text-gray-900">Quick payment</h4>
        <button className="text-gray-400 hover:text-gray-900 transition-colors">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center justify-between">
        {contacts.map((contact, i) => (
          <button key={i} className="flex flex-col items-center space-y-2 group">
            <div className="relative">
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${contact.seed}`} 
                alt={contact.name} 
                className="w-10 h-10 rounded-xl border border-gray-100 group-hover:scale-110 transition-transform bg-gray-50"
              />
              {i === 0 && <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" />}
            </div>
            <span className="text-[10px] font-bold text-gray-400 group-hover:text-gray-900">{contact.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
