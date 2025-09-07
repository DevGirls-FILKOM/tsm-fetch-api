// TODO: implementasikan hook ini menggunakan useState + useEffect
// - terima parameter: { q, category, page }
// - bangun URL berdasarkan prioritas: q -> category -> default
// - fetch ke DummyJSON (atau API lain yang kamu pilih)
// - set loading, error, data, total
// - hitung maxPage dari total dan LIMIT

// import { useEffect, useMemo, useState } from "react";

const LIMIT = 12;

export function useProducts(/* { q, category, page } */) {
  // const [loading, setLoading] = useState(false);
  // const [error, setError] = useState("");
  // const [data, setData] = useState([]);
  // const [total, setTotal] = useState(0);

  // useEffect(() => {
  //   // TODO: tulis logic fetch di sini
  //   // - setLoading(true)
  //   // - build URL berdasarkan q/category/page
  //   // - fetch -> res.json()
  //   // - setData(json.products ?? json)
  //   // - setTotal(json.total ?? (json.products?.length || 0))
  //   // - tangani error (setError)
  //   // - setLoading(false)
  // }, [q, category, page]);

  // const maxPage = useMemo(() => Math.max(1, Math.ceil(total / LIMIT)), [total]);

  // return { loading, error, data, total, maxPage, LIMIT };

  // Placeholder return agar file tidak error sebelum diisi:
  return {
    loading: false,   // TODO
    error: "",        // TODO
    data: [],         // TODO
    total: 0,         // TODO
    maxPage: 1,       // TODO (Math.ceil(total / LIMIT))
    LIMIT,
  };
}
