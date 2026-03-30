import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBookOpen,
  FaChevronRight,
  FaFileArrowDown,
  FaFilter,
  FaUpload,
} from "react-icons/fa6";
import AppSidebar from "../components/AppSidebar";
import { getDocuments } from "../services/documentService";

const collectionTabs = [
  { key: "downloaded", label: "Tài liệu đã tải", icon: FaFileArrowDown },
  { key: "uploaded", label: "Tài liệu đã đăng", icon: FaUpload },
];

function StatCard({ label, value }) {
  return (
    <div className="rounded-[28px] border border-slate-100 bg-white p-5 shadow-sm">
      <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">{label}</p>
      <p className="mt-3 text-3xl font-black text-slate-900">{value}</p>
    </div>
  );
}

export default function Library() {
  const navigate = useNavigate();
  const documents = useMemo(() => getDocuments(), []);
  const [activeCollection, setActiveCollection] = useState("downloaded");
  const [fileType, setFileType] = useState("all");
  const [school, setSchool] = useState("all");
  const fileTypes = useMemo(
    () => ["pdf", "doc", "docx", "ppt", "pptx", "xlsx", "txt", "zip"],
    [],
  );

  const schools = useMemo(
    () => [
      ...new Set(
        [
          ...documents.map((doc) => doc.school).filter(Boolean),
          "Đại học Bách Khoa",
          "Đại học Công nghệ",
          "Trung học Phổ thông",
          "Đại học Kinh tế Quốc dân",
          "Đại học Quốc gia Hà Nội",
          "Đại học Ngoại thương",
          "Học viện Tài chính",
          "Đại học Sư phạm Hà Nội",
          "Đại học Thủy lợi",
          "Đại học FPT",
          "Học viện Ngân hàng",
        ],
      ),
    ],
    [documents],
  );

  const filteredDocuments = useMemo(
    () =>
      documents.filter((doc) => {
        const matchCollection = doc.collection === activeCollection;
        const matchType = fileType === "all" || doc.type === fileType;
        const matchSchool = school === "all" || doc.school === school;
        return matchCollection && matchType && matchSchool;
      }),
    [documents, activeCollection, fileType, school],
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <AppSidebar />

      <main className="ml-[88px] p-8 lg:p-10">
        <div className="mx-auto max-w-7xl space-y-8">
          <section className="rounded-[36px] bg-white p-8 shadow-sm lg:p-10">
            <div className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.28em] text-blue-600">
                  Kho tài liệu
                </p>
                <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-900">
                  Quản lý và tra cứu <span className="text-blue-600">Tài liệu</span>
                </h1>
                <p className="mt-3 max-w-2xl text-slate-500">
                  Lọc theo loại file và trường học, chuyển nhanh giữa tài liệu đã tải và tài
                  liệu đã đăng, rồi bấm vào từng tài liệu để xem file, bình luận, lượt xem và
                  đánh giá.
                </p>
              </div>

              <div className="grid w-full gap-4 sm:grid-cols-3 xl:max-w-xl">
                <StatCard label="Tổng tài liệu" value={documents.length} />
                <StatCard
                  label="Đã tải"
                  value={documents.filter((doc) => doc.collection === "downloaded").length}
                />
                <StatCard
                  label="Đã đăng"
                  value={documents.filter((doc) => doc.collection === "uploaded").length}
                />
              </div>
            </div>
          </section>

          <section className="grid gap-8 xl:grid-cols-[320px_minmax(0,1fr)]">
            <aside className="rounded-[32px] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <FaFilter />
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-900">Bộ lọc tài liệu</h2>
                  <p className="text-sm text-slate-400">Lọc theo file và trường</p>
                </div>
              </div>

              <div className="mt-8 space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-slate-400">
                    Chế độ
                  </p>
                  <div className="space-y-3">
                    {collectionTabs.map((tab) => {
                      const Icon = tab.icon;
                      const active = activeCollection === tab.key;

                      return (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setActiveCollection(tab.key)}
                          className={`flex w-full items-center gap-3 rounded-2xl px-4 py-4 text-left transition ${
                            active
                              ? "bg-blue-600 text-white shadow-lg shadow-blue-100"
                              : "bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                          }`}
                        >
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                              active ? "bg-white/15" : "bg-white"
                            }`}
                          >
                            <Icon />
                          </span>
                          <span className="font-bold">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="mb-3 block text-xs font-black uppercase tracking-[0.22em] text-slate-400">
                    Loại file
                  </label>
                  <select
                    value={fileType}
                    onChange={(e) => setFileType(e.target.value)}
                  className="w-full rounded-2xl bg-slate-50 p-4 font-semibold text-slate-700 outline-none transition focus:ring-2 focus:ring-blue-100"
                >
                  <option value="all">Tất cả file</option>
                  {fileTypes.map((type) => (
                    <option key={type} value={type}>
                      {type.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>

                <div>
                  <label className="mb-3 block text-xs font-black uppercase tracking-[0.22em] text-slate-400">
                    Trường
                  </label>
                  <select
                    value={school}
                    onChange={(e) => setSchool(e.target.value)}
                    className="w-full rounded-2xl bg-slate-50 p-4 font-semibold text-slate-700 outline-none transition focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="all">Tất cả trường</option>
                    {schools.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </aside>

            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">
                    {activeCollection === "downloaded"
                      ? "Danh sách tài liệu đã tải"
                      : "Danh sách tài liệu đã đăng"}
                  </h2>
                  <p className="text-sm text-slate-400">
                    {filteredDocuments.length} tài liệu phù hợp với bộ lọc hiện tại
                  </p>
                </div>
              </div>

              {filteredDocuments.length === 0 ? (
                <div className="rounded-[32px] border border-dashed border-slate-200 bg-white p-12 text-center text-slate-500 shadow-sm">
                  Không có tài liệu nào khớp với bộ lọc bạn đã chọn.
                </div>
              ) : (
                <div className="grid gap-6 lg:grid-cols-2">
                  {filteredDocuments.map((doc) => (
                    <article
                      key={doc.id}
                      className="group rounded-[32px] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-50 text-slate-700">
                          <FaBookOpen className="text-2xl" />
                        </div>
                        <div className="flex flex-wrap justify-end gap-2">
                          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-600">
                            {doc.type.toUpperCase()}
                          </span>
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">
                            {doc.level}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => navigate(`/doc/${doc.id}`)}
                        className="mt-6 text-left"
                      >
                        <h3 className="text-2xl font-black text-slate-900 transition group-hover:text-blue-600">
                          {doc.title}
                        </h3>
                      </button>

                      <p className="mt-2 text-sm text-slate-400">
                        {doc.author} · {doc.school} · {doc.category}
                      </p>
                      <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-500">
                        {doc.summary}
                      </p>

                      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                        <div className="flex gap-4 text-sm font-semibold text-slate-500">
                          <span>{doc.views} lượt xem</span>
                          <span>{doc.rating} sao</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigate(`/doc/${doc.id}`)}
                          className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-4 py-3 font-bold text-white transition hover:bg-blue-700"
                        >
                          Xem tài liệu
                          <FaChevronRight />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </section>
        </div>
      </main>
    </div>
  );
}

