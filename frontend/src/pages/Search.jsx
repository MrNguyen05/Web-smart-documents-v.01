import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import AppSidebar from "../components/AppSidebar";
import { getDocuments } from "../services/documentService";

export default function Search() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get("q") || "");
  const documents = useMemo(() => getDocuments(), []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  const results = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return documents.slice(0, 6);
    return documents.filter((doc) =>
      [doc.title, doc.author, doc.school, doc.category, doc.summary].join(" ").toLowerCase().includes(keyword),
    );
  }, [documents, query]);

  return (
    <div className="app-page">
      <AppSidebar />

      <main className="app-main">
        <div className="dashboard-shell topo-panel app-shell">
          <section className="app-card p-8 lg:p-10">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-orange-500">Search</p>
            <h1 className="mt-3 text-4xl font-black text-slate-950">Tìm kiếm tài liệu</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-500">
              Mình đã chuyển màn tìm kiếm về cùng phong cách với Home và chỉ giữ lại ô tìm kiếm cùng danh sách kết quả.
            </p>

            <div className="relative mt-6 max-w-2xl">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const keyword = e.currentTarget.value.trim();
                    setSearchParams(keyword ? { q: keyword } : {});
                  }
                }}
                placeholder="Nhập tên tài liệu, tác giả, trường hoặc chủ đề..."
                className="app-input pl-12"
              />
              <FaMagnifyingGlass className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" />
            </div>
          </section>

          <section className="mt-6 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {results.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() =>
                  navigate(`/doc/${doc.id}`, {
                    state: {
                      returnTo: {
                        path: '/search',
                        label: 'tìm kiếm',
                      },
                    },
                  })
                }
                className="app-card p-6 text-left transition hover:-translate-y-1 hover:shadow-[0_26px_60px_rgba(15,23,42,0.12)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-600">
                    {doc.type.toUpperCase()}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                    {doc.level}
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-black text-slate-950">{doc.title}</h2>
                <p className="mt-2 text-sm text-slate-400">{doc.author} · {doc.school}</p>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">{doc.summary}</p>
              </button>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}
