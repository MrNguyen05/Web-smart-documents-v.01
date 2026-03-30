import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBookOpen,
  FaDownload,
  FaEye,
  FaFilter,
  FaFolderOpen,
  FaMagnifyingGlass,
  FaRobot,
  FaSparkles,
  FaUpload,
} from "react-icons/fa6";
import AppSidebar from "../components/AppSidebar";
import { getDocuments } from "../services/documentService";

function QuickStat({ icon: Icon, label, value, tone = "blue" }) {
  const styles = {
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-500",
    emerald: "bg-emerald-50 text-emerald-600",
  };

  return (
    <div className="rounded-[24px] border border-slate-100 bg-slate-50 px-4 py-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.24em] text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-black text-slate-900">{value}</p>
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${styles[tone]}`}>
          <Icon />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [openFilter, setOpenFilter] = useState(true);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const docs = useMemo(() => getDocuments(), []);
  const filteredDocs = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return docs;

    return docs.filter((doc) => {
      const searchable = [doc.title, doc.author, doc.level, doc.category, doc.summary, doc.school]
        .join(" ")
        .toLowerCase();
      return searchable.includes(keyword);
    });
  }, [docs, query]);

  const uploadedCount = docs.filter((doc) => doc.collection === "uploaded").length;

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AppSidebar />

      <main className="ml-[88px] flex-1 p-10">
        <div className="mb-10 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[34px] bg-white p-8 shadow-sm">
            <h1 className="text-4xl font-black text-slate-900">
              Thư viện tài liệu <span className="italic text-blue-600">Edu</span>
            </h1>
            <p className="mt-3 inline-flex items-center gap-2 text-slate-500">
              <FaSparkles className="text-blue-500" />
              Chào mừng bạn quay trở lại học tập.
            </p>

            <div className="relative mt-6 w-full max-w-2xl">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm theo tên tài liệu, tác giả, trường hoặc chủ đề..."
                className="w-full rounded-[26px] border-2 border-amber-200 bg-white py-4 pl-14 pr-5 text-sm font-medium text-slate-800 shadow-[0_10px_30px_rgba(249,115,22,0.08)] outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:ring-4 focus:ring-blue-100"
              />
              <FaMagnifyingGlass className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" />
            </div>
          </div>

          <div className="rounded-[34px] bg-white p-6 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">Tổng quan nhanh</p>
            <h2 className="mt-3 text-3xl font-black text-slate-900">Tài liệu của bạn</h2>
            <p className="mt-2 text-sm text-slate-500">
              Theo dõi nhanh số lượng tài liệu hiện có, tài liệu đã đăng và số kết quả đang hiển thị.
            </p>

            <div className="mt-5 grid gap-3">
              <QuickStat icon={FaFolderOpen} label="Tổng file" value={docs.length} tone="blue" />
              <QuickStat icon={FaUpload} label="Đã đăng" value={uploadedCount} tone="orange" />
              <QuickStat icon={FaEye} label="Đang hiển thị" value={filteredDocs.length} tone="emerald" />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-10 xl:flex-row">
          <div className="w-full rounded-[30px] border bg-white p-6 shadow-sm xl:w-80">
            <div
              className="mb-6 flex cursor-pointer justify-between"
              onClick={() => setOpenFilter(!openFilter)}
            >
              <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-slate-800">
                <FaFilter className="text-blue-600" />
                Bộ lọc tài liệu
              </span>
              <span className={`font-bold text-slate-500 transition-transform ${!openFilter ? "rotate-180" : ""}`}>
                ^
              </span>
            </div>

            {openFilter ? (
              <div className="space-y-6">
                <div>
                  <p className="mb-3 text-xs font-bold text-slate-400">GỢI Ý TÌM KIẾM</p>
                  <div className="flex flex-wrap gap-2">
                    {["Cấu trúc dữ liệu", "Machine Learning", "Tiếng Anh", "Đại học"].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setQuery(item)}
                        className="rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-600 transition hover:bg-blue-50 hover:text-blue-600"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                  <div className="mb-2 inline-flex items-center gap-2 font-semibold text-slate-700">
                    <FaSparkles className="text-blue-600" />
                    Mẹo tìm kiếm
                  </div>
                  Nhập từ khóa ở ô tìm kiếm để lọc nhanh tài liệu. Sau đó bấm vào một thẻ tài liệu để xem nội dung chi tiết và phần bình luận.
                </div>
              </div>
            ) : null}
          </div>

          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">
                {query ? `Kết quả cho "${query}"` : "Tài liệu dành cho bạn"}
              </h2>
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">
                <FaFolderOpen />
                {filteredDocs.length} tài liệu
              </span>
            </div>

            {filteredDocs.length === 0 ? (
              <div className="rounded-[30px] border border-dashed border-slate-200 bg-white p-10 text-center text-slate-500">
                Không tìm thấy file phù hợp. Hãy thử từ khóa khác.
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2">
                {filteredDocs.map((doc) => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => navigate(`/doc/${doc.id}`)}
                    className="group rounded-[30px] border border-slate-50 bg-white p-7 text-left shadow-[0_15px_50px_rgba(0,0,0,0.03)] transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-50"
                  >
                    <div className="relative flex h-52 items-center justify-center rounded-3xl bg-slate-50 group-hover:bg-blue-50">
                      <div className={`rounded-3xl p-5 ${doc.type === "pdf" ? "bg-red-50 text-red-500" : "bg-indigo-50 text-indigo-500"}`}>
                        <FaBookOpen className="text-5xl" />
                      </div>
                      <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-blue-600 shadow">
                        {doc.level}
                      </span>
                    </div>

                    <h4 className="mt-5 text-lg font-bold text-slate-900">{doc.title}</h4>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-400">{doc.summary}</p>

                    <div className="mt-6 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs text-slate-400">
                        <FaEye className="text-blue-500" />
                        {doc.views}
                        <FaDownload className="ml-2 text-blue-500" />
                        {doc.downloads}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white transition group-hover:scale-110">
                        <FaDownload />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <div className="fixed bottom-8 right-8 z-[60]">
        <button
          type="button"
          className="chatbot-bounce group flex h-16 w-16 items-center justify-center rounded-full bg-slate-900 text-white shadow-2xl transition-all hover:scale-110"
          aria-label="Mở chatbot EduShare"
        >
          <FaRobot className="text-2xl" />
          <span className="absolute right-20 whitespace-nowrap rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-900 opacity-0 shadow-lg transition-all group-hover:opacity-100">
            Chatbot EduShare
          </span>
        </button>
      </div>
    </div>
  );
}
