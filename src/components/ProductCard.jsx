export default function ProductCard({ p }) {
  const price = `Rp ${Number(p.price).toLocaleString("id-ID")}`;
  return (
    <div className="rounded-2xl border border-gray-200 p-3 shadow-sm hover:shadow transition">
      <img
        className="w-full aspect-[4/3] object-cover rounded-xl bg-gray-100"
        src={p.thumbnail}
        alt={p.title}
        loading="lazy"
      />
      <div className="mt-2 font-semibold leading-snug line-clamp-2">{p.title}</div>
      <div className="mt-1 flex items-center justify-between">
        <div className="font-bold">{price}</div>
        <div className="text-xs text-gray-500">★ {p.rating ?? "-"}</div>
      </div>
      <div className="text-xs text-gray-500 mt-1">{p.category}</div>
      <button
        className="mt-2 w-full rounded-xl bg-black text-white py-2 text-sm"
        onClick={() => alert(`Detail produk #${p.id} (demo)`)}
      >
        Lihat Detail
      </button>
    </div>
  );
}
