import { useEffect, useMemo, useState } from "react";
import { useNavigate, Link, useLocation, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaCommentDots,
  FaDownload,
  FaEye,
  FaFileCode,
  FaFileLines,
  FaFilePdf,
  FaFileWord,
  FaLayerGroup,
  FaPaperPlane,
  FaReply,
  FaStar,
  FaTrash,
  FaXmark,
} from "react-icons/fa6";
import { getCurrentUser } from "../services/authService";
import {
  addDocumentComment,
  addDocumentReply,
  getDocumentById,
  incrementDocumentDownloads,
  incrementDocumentViews,
  markDocumentDownloaded,
  removeDownloadedDocument,
  removeUploadedDocument,
  rateDocumentLocally,
  subscribeDocuments,
} from "../services/documentService";

function FilePreview({ doc, onOpenFullFile, onActionFile, ratingDraft, onRate, isDeleteMode }) {
  const normalizedType = String(doc.type || "").toLowerCase();
  const previewIcon =
    normalizedType === "pdf"
      ? FaFilePdf
      : normalizedType === "word" || normalizedType === "docx"
        ? FaFileWord
        : normalizedType === "code"
          ? FaFileCode
          : FaFileLines;
  const PreviewIcon = previewIcon;
  const previewTheme =
    normalizedType === "pdf"
      ? "from-orange-500 via-orange-500 to-amber-400"
      : normalizedType === "word" || normalizedType === "docx"
        ? "from-blue-600 via-blue-500 to-cyan-400"
        : normalizedType === "code"
          ? "from-slate-700 via-slate-600 to-slate-500"
          : "from-slate-800 via-slate-700 to-slate-500";

  return (
    <section className="app-card overflow-hidden border border-white/70 bg-white/95 shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
      <div className={`relative overflow-hidden bg-gradient-to-br ${previewTheme} px-8 py-8 text-white`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.14),transparent_28%)]" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-white/15 backdrop-blur-sm">
              <PreviewIcon className="text-3xl" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-black uppercase tracking-[0.2em]">
                <FaLayerGroup />
                Xem file
              </div>
              <h2 className="mt-4 text-3xl font-black leading-tight">{doc.fileName}</h2>
              <p className="mt-2 max-w-2xl text-sm text-white/80">
                Bản xem nhanh nội dung tài liệu theo giao diện hiện tại. Bạn có thể đọc thông tin,
                theo dõi từng phần và trao đổi ngay ở cột bình luận.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-[22px] border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-sm">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/65">Định dạng</p>
              <p className="mt-2 text-lg font-black uppercase">{doc.type}</p>
            </div>
            <div className="rounded-[22px] border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-sm">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/65">Lượt xem</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-black">
                <FaEye className="text-sm" />
                {doc.views}
              </p>
            </div>
            <div className="rounded-[22px] border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-sm">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/65">Lượt tải</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-black">
                <FaDownload className="text-sm" />
                {doc.downloads}
              </p>
            </div>
          </div>

          <div className="relative mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenFullFile}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/15"
            >
              <FaEye />
              Xem toàn bộ file
            </button>
            <button
              type="button"
              onClick={onActionFile}
              className={`inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white px-4 py-3 text-sm font-bold transition ${
                isDeleteMode
                  ? "text-red-600 hover:bg-red-50 hover:text-red-700"
                  : "text-slate-900 hover:bg-orange-50 hover:text-orange-500"
              }`}
            >
              {isDeleteMode ? <FaTrash /> : <FaDownload />}
              {isDeleteMode ? "Xóa file" : "Tải file"}
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 p-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:p-8">
        <aside className="app-soft-card rounded-[28px] border border-slate-100 p-5">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-slate-400">Tổng quan</p>
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">Tên file</p>
              <p className="mt-2 text-sm font-bold text-slate-900">{doc.fileName}</p>
            </div>
            <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">Danh mục</p>
              <p className="mt-2 text-sm font-bold text-slate-900">{doc.category}</p>
            </div>
            <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">Môn học</p>
              <p className="mt-2 text-sm font-bold text-slate-900">{doc.subject}</p>
            </div>
            <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">Người đăng</p>
              <p className="mt-2 text-sm font-bold text-slate-900">{doc.author}</p>
            </div>
            <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">Đánh giá</p>
              <div className="mt-2 flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => onRate(star)}
                    className={`transition ${
                      star <= ratingDraft ? "text-orange-400" : "text-slate-200 hover:text-orange-300"
                    }`}
                  >
                    <FaStar />
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs font-semibold text-slate-500">
                {doc.rating} / 5 ({doc.ratingCount} đánh giá)
              </p>
            </div>
          </div>
        </aside>

        <div className="space-y-5">
          {doc.content.map((paragraph, index) => (
            <article
              key={index}
              className="rounded-[30px] border border-slate-100 bg-[linear-gradient(180deg,#ffffff,#f8fafc)] p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]"
            >
              <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.22em] text-slate-400">
                    Trang {index + 1}
                  </p>
                  <p className="mt-2 text-lg font-black text-slate-950">
                    {index === 0 ? "Mở đầu tài liệu" : `Nội dung phần ${index + 1}`}
                  </p>
                </div>
                <span className="rounded-full bg-orange-50 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-500">
                  Preview
                </span>
              </div>

              <div className="mt-5 rounded-[24px] bg-white p-5 text-[15px] leading-8 text-slate-600 shadow-sm">
                {paragraph}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DocumentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [comment, setComment] = useState("");
  const [replyDrafts, setReplyDrafts] = useState({});
  const [version, setVersion] = useState(0);
  const [ratingDraft, setRatingDraft] = useState(0);
  const [isFullFileOpen, setIsFullFileOpen] = useState(false);
  const returnTo = location.state?.returnTo || {
    path: "/library",
    label: "thư viện",
  };
  const isLibraryMode = returnTo.path === "/library";

  const doc = useMemo(() => {
    void version;
    return getDocumentById(id);
  }, [id, version]);

  useEffect(() => subscribeDocuments(() => setVersion((value) => value + 1)), []);
  useEffect(() => {
    if (!id || typeof window === "undefined") return;

    const viewKey = `edushare-viewed-${id}`;
    if (window.sessionStorage.getItem(viewKey)) return;

    incrementDocumentViews(id);
    window.sessionStorage.setItem(viewKey, "1");
  }, [id]);

  if (!doc) {
    return (
      <div className="app-page">
        <main className="min-h-screen px-4 py-6 md:px-8 lg:px-10">
          <div className="dashboard-shell app-shell flex items-center justify-center">
            <div className="app-card w-full max-w-3xl p-10 text-center">
              <p className="text-lg font-semibold text-slate-900">Không tìm thấy tài liệu.</p>
              <button
                type="button"
                onClick={() => navigate(returnTo.path)}
                className="mt-4 inline-block text-orange-500"
              >
                {`Quay lại ${returnTo.label}`}
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const handleCommentSubmit = () => {
    const trimmed = comment.trim();
    if (!trimmed) return;

    const user = getCurrentUser();
    if (!user) {
      alert("Vui lòng đăng nhập để bình luận.");
      navigate("/login");
      return;
    }

    addDocumentComment(doc.id, trimmed, user.name);
    setComment("");
    setVersion((value) => value + 1);
  };

  const handleRateDocument = (nextRating) => {
    const user = getCurrentUser();
    if (!user) {
      alert("Vui lòng đăng nhập để đánh giá tài liệu.");
      navigate("/login");
      return;
    }

    rateDocumentLocally(doc.id, nextRating);
    setRatingDraft(nextRating);
    setVersion((value) => value + 1);
  };

  const handleDownloadFile = () => {
    incrementDocumentDownloads(doc.id);
    markDocumentDownloaded(doc.id);
    setVersion((value) => value + 1);

    const content = [
      doc.title,
      `Tac gia: ${doc.author}`,
      `Truong: ${doc.school}`,
      "",
      ...doc.content,
    ].join("\n\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = window.URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = doc.fileName || `${doc.title}.txt`;
    anchor.click();
    window.URL.revokeObjectURL(url);
  };

  const handleDeleteFile = async () => {
    const confirmed = window.confirm("Bạn muốn xóa file này khỏi kho tài liệu?");
    if (!confirmed) return;

    removeDownloadedDocument(doc.id);
    removeUploadedDocument(doc.id);
    navigate(returnTo.path);
  };

  return (
    <div className="app-page">
      <main className="min-h-screen px-4 py-6 md:px-8 lg:px-10">
        <div className="dashboard-shell topo-panel app-shell">
          <button
            type="button"
            onClick={() => navigate(returnTo.path)}
            className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:text-orange-500"
          >
            <FaArrowLeft />
            {`Quay lại ${returnTo.label}`}
          </button>

          <div className="app-card border border-white/70 bg-white/95 p-8 lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                  {doc.level}
                </span>
                <h1 className="mt-4 text-3xl font-black text-slate-950 lg:text-4xl">{doc.title}</h1>
                <p className="mt-2 text-slate-400">
                  Tác giả: {doc.author} · {doc.time} · {doc.category} · {doc.school}
                </p>
                <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">{doc.summary}</p>
              </div>

              <div className="rounded-3xl border border-orange-100 bg-orange-50/60 px-5 py-4 text-sm text-slate-500">
                <p>Lượt xem: {doc.views}</p>
                <p>Lượt tải: {doc.downloads}</p>
                <p className="mt-1 flex items-center gap-2">
                  <FaStar className="text-orange-500" />
                  {doc.rating} / 5 ({doc.ratingCount} đánh giá)
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.95fr]">
            <FilePreview
              doc={doc}
              onOpenFullFile={() => setIsFullFileOpen(true)}
              onActionFile={isLibraryMode ? handleDeleteFile : handleDownloadFile}
              ratingDraft={ratingDraft}
              onRate={handleRateDocument}
              isDeleteMode={isLibraryMode}
            />

            <aside className="app-card border border-white/70 bg-white/95 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-100 text-orange-500 shadow-sm">
                  <FaCommentDots />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-950">Bình luận</h2>
                  <p className="text-sm text-slate-400">Trao đổi trực tiếp dưới tài liệu</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {doc.comments.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-orange-200 bg-orange-50/40 p-4 text-sm text-slate-500">
                    Chưa có bình luận nào.
                  </div>
                ) : (
                  doc.comments.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-[26px] border border-orange-100 bg-[linear-gradient(180deg,#fff,#fff7ed)] p-4 shadow-sm"
                    >
                      <p className="text-sm font-bold text-slate-800">
                        {item.author}
                        <span className="ml-2 text-xs font-normal text-slate-400">{item.time}</span>
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{item.content}</p>

                      {item.replies.length > 0 ? (
                        <div className="mt-4 space-y-3 border-l-2 border-orange-200 pl-4">
                          {item.replies.map((reply) => (
                            <div key={reply.id} className="rounded-2xl border border-slate-100 bg-white p-3">
                              <p className="text-sm font-bold text-slate-800">
                                {reply.author}
                                <span className="ml-2 text-xs font-normal text-slate-400">
                                  {reply.time}
                                </span>
                              </p>
                              <p className="mt-1 text-sm leading-6 text-slate-600">
                                {reply.content}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : null}

                      <div className="mt-4 space-y-3">
                        <textarea
                          value={replyDrafts[item.id] || ""}
                          onChange={(e) =>
                            setReplyDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                          }
                          rows="2"
                          placeholder="Trả lời bình luận này..."
                          className="app-input text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const content = (replyDrafts[item.id] || "").trim();
                            if (!content) return;

                            const user = getCurrentUser();
                            if (!user) {
                              alert("Vui lòng đăng nhập để trả lời bình luận.");
                              navigate("/login");
                              return;
                            }

                            addDocumentReply(doc.id, item.id, content, user.name);
                            setReplyDrafts((prev) => ({ ...prev, [item.id]: "" }));
                            setVersion((value) => value + 1);
                          }}
                          className="inline-flex items-center gap-2 rounded-2xl border border-orange-100 bg-white px-4 py-2 text-sm font-bold text-orange-500 transition hover:bg-orange-50"
                        >
                          <FaReply />
                          Trả lời
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-6 space-y-3 border-t border-orange-100 pt-6">
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows="4"
                  placeholder="Viết bình luận của bạn..."
                  className="app-input"
                />
                <button
                  type="button"
                  onClick={handleCommentSubmit}
                  className="inline-flex items-center gap-2 rounded-2xl bg-orange-500 px-5 py-3 font-bold text-white transition hover:bg-orange-600"
                >
                  <FaPaperPlane />
                  Gửi bình luận
                </button>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {isFullFileOpen ? (
        <div className="fixed inset-0 z-[120] bg-slate-950/55 px-4 py-6 backdrop-blur-sm md:px-8">
          <div className="mx-auto flex h-full max-w-6xl flex-col overflow-hidden rounded-[36px] border border-white/20 bg-white shadow-[0_30px_120px_rgba(15,23,42,0.22)]">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">Toàn bộ file</p>
                <h2 className="mt-2 text-2xl font-black text-slate-950">{doc.fileName}</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsFullFileOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 transition hover:bg-slate-200"
              >
                <FaXmark />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-[linear-gradient(180deg,#f8fafc,#ffffff)] px-5 py-6 md:px-8">
              <div className="mx-auto max-w-4xl space-y-6">
                {doc.content.map((paragraph, index) => (
                  <article
                    key={index}
                    className="rounded-[30px] border border-slate-100 bg-white p-6 shadow-[0_18px_36px_rgba(15,23,42,0.06)]"
                  >
                    <p className="text-[11px] font-black uppercase tracking-[0.24em] text-slate-400">
                      Trang {index + 1}
                    </p>
                    <div className="mt-4 text-[15px] leading-8 text-slate-600">{paragraph}</div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default DocumentDetail;
