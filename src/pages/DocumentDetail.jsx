import { useEffect, useMemo, useState } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaCommentDots,
  FaPaperPlane,
  FaReply,
  FaStar,
} from "react-icons/fa6";
import { getCurrentUser } from "../services/authService";
import {
  addDocumentComment,
  addDocumentReply,
  getDocumentById,
  subscribeDocuments,
} from "../services/documentService";

function FilePreview({ doc }) {
  return (
    <section className="rounded-[32px] bg-white p-8 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Xem file tài liệu</h2>
          <p className="text-sm text-slate-400">
            File gốc: {doc.fileName} · Định dạng: {doc.type.toUpperCase()}
          </p>
        </div>
        <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">
          Có thể xem trực tiếp nội dung bên dưới
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-[28px] border border-slate-100 bg-slate-50">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <p className="font-bold text-slate-700">{doc.fileName}</p>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-blue-600">
            Preview
          </span>
        </div>
        <div className="space-y-4 p-5">
          {doc.content.map((paragraph, index) => (
            <div key={index} className="rounded-2xl bg-white p-5 leading-7 text-slate-600">
              <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                Trang {index + 1}
              </p>
              <p>{paragraph}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DocumentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [comment, setComment] = useState("");
  const [replyDrafts, setReplyDrafts] = useState({});
  const [version, setVersion] = useState(0);

  const doc = useMemo(() => getDocumentById(id), [id, version]);

  useEffect(() => subscribeDocuments(() => setVersion((value) => value + 1)), []);

  if (!doc) {
    return (
      <div className="min-h-screen bg-slate-50 p-10">
        <div className="mx-auto max-w-4xl rounded-[32px] bg-white p-10 shadow-sm">
          <p className="text-lg font-semibold text-slate-900">Không tìm thấy tài liệu.</p>
          <Link to="/library" className="mt-4 inline-block text-blue-600">
            Quay lại thư viện
          </Link>
        </div>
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

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <Link
          to="/library"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:text-blue-600"
        >
          <FaArrowLeft />
          Quay lại thư viện
        </Link>

        <div className="rounded-[32px] bg-white p-8 shadow-sm lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                {doc.level}
              </span>
              <h1 className="mt-4 text-3xl font-black text-slate-900">{doc.title}</h1>
              <p className="mt-2 text-slate-400">
                Tác giả: {doc.author} · {doc.time} · {doc.category} · {doc.school}
              </p>
              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">{doc.summary}</p>
            </div>

            <div className="rounded-3xl bg-slate-50 px-5 py-4 text-sm text-slate-500">
              <p>Lượt xem: {doc.views}</p>
              <p>Lượt tải: {doc.downloads}</p>
              <p className="mt-1 flex items-center gap-2">
                <FaStar className="text-yellow-500" />
                {doc.rating} / 5 ({doc.ratingCount} đánh giá)
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.95fr]">
          <FilePreview doc={doc} />

          <aside className="rounded-[32px] bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <FaCommentDots />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Bình luận</h2>
                <p className="text-sm text-slate-400">Trao đổi ngay dưới tài liệu này</p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {doc.comments.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 p-4 text-sm text-slate-400">
                  Chưa có bình luận nào.
                </div>
              ) : (
                doc.comments.map((item) => (
                  <div key={item.id} className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm font-bold text-slate-800">
                      {item.author}
                      <span className="ml-2 text-xs font-normal text-slate-400">{item.time}</span>
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.content}</p>

                    {item.replies.length > 0 ? (
                      <div className="mt-4 space-y-3 border-l-2 border-blue-100 pl-4">
                        {item.replies.map((reply) => (
                          <div key={reply.id} className="rounded-2xl bg-white p-3">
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
                        className="w-full rounded-2xl bg-white p-3 text-sm text-slate-700 outline-none transition focus:ring-2 focus:ring-blue-100"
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
                        className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-sm font-bold text-blue-600 transition hover:bg-blue-50"
                      >
                        <FaReply />
                        Trả lời
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows="4"
                placeholder="Viết bình luận của bạn..."
                className="w-full rounded-2xl bg-slate-50 p-4 text-slate-700 outline-none transition focus:ring-2 focus:ring-blue-100"
              />
              <button
                type="button"
                onClick={handleCommentSubmit}
                className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
              >
                <FaPaperPlane />
                Gửi bình luận
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default DocumentDetail;
