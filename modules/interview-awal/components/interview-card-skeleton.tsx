export default function InterviewCardSkeleton() {
  return (
    <div className="rounded-xl bg-white border border-gray-100 shadow-sm p-5 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div className="space-y-2">
          <div className="h-4 w-40 rounded bg-gray-200" />
          <div className="h-3 w-28 rounded bg-gray-200" />
        </div>
        <div className="space-y-1">
          <div className="h-5 w-20 rounded-full bg-gray-200" />
          <div className="h-5 w-16 rounded-full bg-gray-200" />
        </div>
      </div>
      <div className="space-y-2 mb-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="h-4 w-4 rounded bg-gray-200" />
            <div className="h-3 w-48 rounded bg-gray-200" />
          </div>
        ))}
      </div>
      <div className="flex gap-2 pt-2 border-t border-gray-100">
        <div className="flex-1 h-9 rounded-lg bg-gray-200" />
        <div className="flex-1 h-9 rounded-lg bg-gray-200" />
      </div>
    </div>
  );
}
