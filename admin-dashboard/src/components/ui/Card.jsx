export default function Card({ title, value, icon, trend }) {
  const isPositive = trend?.startsWith("+");
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 p-6 group cursor-default hover:scale-105 hover:-translate-y-1">
      <div className="flex items-center justify-between mb-4">
        <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
          {icon}
        </span>
        {trend && (
          <span
            className={`text-xs font-bold px-3 py-1.5 rounded-lg font-mono shadow-sm ${isPositive ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}
          >
            {trend}
          </span>
        )}
      </div>
      <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
        {title}
      </p>
      <p className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent group-hover:from-indigo-600 group-hover:to-indigo-400 transition-all duration-300">
        {value}
      </p>
    </div>
  );
}
