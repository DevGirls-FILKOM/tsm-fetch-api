export default function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-gray-200 p-3">
      <div className="w-full aspect-[4/3] rounded-xl bg-gray-100 animate-pulse" />
      <div className="mt-2 h-4 w-4/5 bg-gray-100 rounded animate-pulse" />
      <div className="mt-2 h-4 w-2/5 bg-gray-100 rounded animate-pulse" />
    </div>
  );
}
