export default function InvoicesLoading() {
  return (
    <div className="p-6">
      <div className="animate-pulse">
        <div className="flex items-center justify-between mb-6">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="flex gap-3">
            <div className="h-8 w-20 bg-gray-200 rounded"></div>
            <div className="h-8 w-40 bg-gray-200 rounded"></div>
            <div className="h-8 w-20 bg-gray-200 rounded"></div>
          </div>
        </div>

        <div className="h-10 bg-gray-200 rounded mb-6"></div>

        <div className="border rounded-lg">
          <div className="h-12 bg-gray-200"></div>
          {[...Array(7)].map((_, i) => (
            <div key={i} className="h-16 bg-gray-100 border-b border-gray-200"></div>
          ))}
        </div>
      </div>
    </div>
  )
}
