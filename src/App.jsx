// import { useState } from "react";
// import { useProducts } from "./hooks/useProducts.js";
import ProductCard from "./components/ProductCard.jsx";
import SkeletonCard from "./components/SkeletonCard.jsx";

const CATEGORIES = [
  { value: "", label: "Semua Kategori" },
  { value: "laptops", label: "Laptops" },
  { value: "smartphones", label: "Smartphones" },
  { value: "fragrances", label: "Fragrances" },
  // cek dokumentasi di JSON dan cocokkan :)
];

export default function App() {
 // TODO: ganti semua konstanta di bawah dengan state (useState) saat hands-on
  // const [q, setQ] = useState("");
  // const [cat, setCat] = useState("");
  // const [page, setPage] = useState(1);

  const q = "";              // TODO: nilai query pencarian
  const cat = "";            // TODO: nilai kategori terpilih
  const page = 1;            // TODO: nomor halaman aktif

  // TODO: hubungkan ke hook useProducts untuk fetch data
  // const { loading, error, data, total, maxPage } = useProducts({ q, category: cat, page });

  const loading = false;     // TODO: ubah sesuai status loading dari hook
  const error = "";          // TODO: isi pesan error dari hook
  const data = [];           // TODO: array produk dari API
  const total = 0;           // TODO: total item dari API
  const maxPage = 1;         // TODO: hitung dari total/limit

  // NO-OP handlers sementara (supaya UI tetap jalan)
  const noop = () => {};
  const applyFilters = () => {
    // TODO: setPage(1) dan trigger refetch
  };

  return (
    <div className="max-w-6xl mx-auto p-4 bg-pink-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-5 text-pink-700 text-center">
        🌸 Katalog Produk 🌸
      </h1>

      {/* Toolbar */}
      <div className="flex flex-wrap gap-2 mb-6 justify-center">
        <input
          className="border-2 border-pink-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
          placeholder="Cari produk (mis. laptop)"
          value={q}
          onChange={noop /* TODO: (e) => setQ(e.target.value) */}
        />
        <select
          className="border-2 border-pink-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
          value={cat}
          onChange={noop /* TODO: (e) => setCat(e.target.value) */}
        >
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        <button
          className="rounded-xl bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 transition"
          onClick={applyFilters}
        >
          Terapkan
        </button>
      </div>

      {/* Status */}
      {loading && (
        <p className="text-sm text-pink-500 text-center">Memuat data…</p>
      )}
      {error && (
        <p className="text-sm text-red-500 text-center">Gagal memuat: {error}</p>
      )}
      {!loading && !error && (
        <p className="text-xs text-pink-600 mb-4 text-center">Total: {total}</p>
      )}

      {/* Grid Produk */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
        {loading
          ? Array.from({ length: 12 }, (_, i) => <SkeletonCard key={i} />)
          : data.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>

      {/* Pagination */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          className="px-4 py-2 rounded-xl border border-pink-400 text-pink-600 disabled:opacity-40"
          disabled={page <= 1}
          onClick={noop /* TODO: () => setPage(page - 1) */}
        >
          ⬅️ Sebelumnya
        </button>
        <span className="text-sm text-pink-700 font-semibold">
          Hal {page} / {maxPage}
        </span>
        <button
          className="px-4 py-2 rounded-xl border border-pink-400 text-pink-600 disabled:opacity-40"
          disabled={page >= maxPage}
          onClick={noop /* TODO: () => setPage(page + 1) */}
        >
          Berikutnya ➡️
        </button>
      </div>
    </div>
  );
}
