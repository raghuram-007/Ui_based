export default function SkeletonTable({ rows = 6 }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-lg animate-pulse">
      <div className="bg-gray-50 px-5 py-4 flex gap-6 border-b border-gray-200">
        {["w-8", "w-28", "w-36", "w-24"].map((w, i) => (
          <div key={i} className={`h-3.5 ${w} bg-gray-300 rounded-md`} />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="px-5 py-4 flex gap-6 border-t border-gray-200 hover:bg-gray-50 transition-colors">
          <div className="w-8 h-3 bg-gray-200 rounded-md" />
          <div className="w-32 h-3 bg-gray-200 rounded-md" />
          <div className="w-40 h-3 bg-gray-200 rounded-md" />
          <div className="w-24 h-3 bg-gray-200 rounded-md" />
        </div>
      ))}
    </div>
  )
}