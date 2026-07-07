interface CategoryProps {
  label: string;
  percentage: number;
  color: string;
}

function CategoryItem({ label, percentage, color }: CategoryProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className={`w-2 h-2 rounded-full ${color}`} />
        <span className="text-xs font-bold text-gray-500">{label}</span>
      </div>
      <span className="text-xs font-black text-gray-900">{percentage}%</span>
    </div>
  );
}

export default function CostAnalysis() {
  const categories = [
    { label: "Vivienda", percentage: 18, color: "bg-blue-500" },
    { label: "Pagos de deuda", percentage: 7, color: "bg-cyan-400" },
    { label: "Alimentación", percentage: 6, color: "bg-orange-400" },
    { label: "Transporte", percentage: 9, color: "bg-amber-400" },
    { label: "Salud", percentage: 10, color: "bg-emerald-500" },
    { label: "Inversiones", percentage: 17, color: "bg-lime-500" },
    { label: "Otros", percentage: 33, color: "bg-gray-200" },
  ];

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h4 className="text-sm font-black text-gray-900 uppercase tracking-widest">Análisis de costos</h4>
          <p className="text-[10px] font-bold text-gray-400 mt-0.5">Resumen de gastos</p>
        </div>
        <select className="text-[10px] font-bold text-gray-500 bg-gray-50 px-2 py-1.5 rounded-lg border border-gray-100 focus:outline-none">
          <option>Enero</option>
          <option>Febrero</option>
        </select>
      </div>

      <div className="mb-8">
        <p className="text-4xl font-black text-gray-900 mb-6">$8,450</p>
        <div className="flex w-full h-3 rounded-full overflow-hidden">
          {categories.map((cat, i) => (
            <div 
              key={i} 
              className={cat.color} 
              style={{ width: `${cat.percentage}%` }} 
              title={`${cat.label}: ${cat.percentage}%`}
            />
          ))}
        </div>
      </div>

      <div className="space-y-4 flex-1">
        {categories.map((cat, i) => (
          <CategoryItem key={i} {...cat} />
        ))}
      </div>
    </div>
  );
}
