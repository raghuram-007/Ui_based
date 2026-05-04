export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 animate-pulse shadow-md hover:shadow-lg transition-shadow">
      <div className="flex justify-between mb-4">
        <div className="w-8 h-8 bg-gray-300 rounded-lg" />
        <div className="w-12 h-5 bg-gray-300 rounded-md" />
      </div>
      <div className="w-20 h-3 bg-gray-300 rounded-md mb-3" />
      <div className="w-24 h-8 bg-gray-300 rounded-md" />
    </div>
  )
}