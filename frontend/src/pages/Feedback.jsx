import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaCommentDots, FaReply } from "react-icons/fa6";
import AppSidebar from "../components/AppSidebar";
import { getCurrentUser } from "../services/authService";
import { addDocumentReply, getDocuments, subscribeDocuments } from "../services/documentService";

function FeedbackThread({ doc, onReply }) {
  const [replyDrafts, setReplyDrafts] = useState({});

  return (
    <article className="app-card border border-white/70 bg-white/95 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)] lg:p-7">
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.24em] text-orange-500">
            {doc.school}
          </p>
          <h3 className="mt-2 text-2xl font-black text-slate-950">{doc.title}</h3>
          <p className="mt-2 text-sm text-slate-400">
            {doc.comments.length} bình luận · {doc.views} lượt xem · {doc.rating} sao
          </p>
        </div>

        <Link
          to={`/doc/${doc.id}`}
          className="rounded-2xl bg-orange-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
        >
          Xem file
        </Link>
      </div>

      <div className="mt-6 space-y-4">
        {doc.comments.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-orange-200 bg-orange-50/40 p-4 text-sm text-slate-500">
            Tài liệu này chưa có bình luận nào.
          </div>
        ) : (
          doc.comments.map((comment) => (
            <div
              key={comment.id}
              className="rounded-[26px] border border-orange-100 bg-[linear-gradient(180deg,#fff,#fff7ed)] p-4 shadow-sm"
            >
              <p className="text-sm font-bold text-slate-800">
                {comment.author}
                <span className="ml-2 text-xs font-normal text-slate-400">{comment.time}</span>
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{comment.content}</p>

              {comment.replies.length > 0 ? (
                <div className="mt-4 space-y-3 border-l-2 border-orange-200 pl-4">
                  {comment.replies.map((reply) => (
                    <div key={reply.id} className="rounded-2xl border border-slate-100 bg-white p-3">
                      <p className="text-sm font-bold text-slate-800">
                        {reply.author}
                        <span className="ml-2 text-xs font-normal text-slate-400">{reply.time}</span>
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{reply.content}</p>
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="mt-4 space-y-3">
                <textarea
                  value={replyDrafts[comment.id] || ""}
                  onChange={(e) =>
                    setReplyDrafts((prev) => ({ ...prev, [comment.id]: e.target.value }))
                  }
                  rows="2"
                  placeholder="Trả lời bình luận này..."
                  className="app-input text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    const content = (replyDrafts[comment.id] || "").trim();
                    if (!content) return;
                    onReply(doc.id, comment.id, content);
                    setReplyDrafts((prev) => ({ ...prev, [comment.id]: "" }));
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
    </article>
  );
}

export default function Feedback() {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState(() => getDocuments());

  useEffect(() => subscribeDocuments(setDocuments), []);

  const uploadedDocs = useMemo(
    () => documents.filter((doc) => doc.collection === "uploaded"),
    [documents],
  );
  const docsWithComments = useMemo(
    () => uploadedDocs.filter((doc) => doc.comments.length > 0),
    [uploadedDocs],
  );
  const totalComments = useMemo(
    () => uploadedDocs.reduce((sum, doc) => sum + doc.comments.length, 0),
    [uploadedDocs],
  );

  return (
    <div className="app-page">
      <AppSidebar />

      <main className="app-main">
        <div className="dashboard-shell topo-panel app-shell">
          <section className="mb-6 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-black uppercase tracking-[0.28em] text-orange-500">
                Feedback Center
              </p>
              <h1 className="mt-3 text-4xl font-black text-slate-950 lg:text-5xl">
                Gom comment từ tài liệu bạn đã đăng
              </h1>
              <p className="mt-4 text-base leading-7 text-slate-500">
                Mình đã bỏ bớt phần phụ để màn góp ý chỉ còn tập trung vào trả lời bình luận và mở tài liệu.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 xl:min-w-[420px]">
              <div className="app-card p-5">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">Đã đăng</p>
                <p className="mt-3 text-3xl font-black text-slate-950">{uploadedDocs.length}</p>
              </div>
              <div className="app-card p-5">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">Có comment</p>
                <p className="mt-3 text-3xl font-black text-orange-500">{docsWithComments.length}</p>
              </div>
              <div className="app-card p-5">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">Tổng comment</p>
                <p className="mt-3 text-3xl font-black text-slate-950">{totalComments}</p>
              </div>
            </div>
          </section>

          {uploadedDocs.length === 0 ? (
            <div className="app-card border border-white/70 bg-white/95 p-12 text-center text-slate-500">
              Bạn chưa đăng tài liệu nào nên chưa có comment để gom tại đây.
            </div>
          ) : docsWithComments.length === 0 ? (
            <div className="app-card border border-white/70 bg-white/95 p-12 text-center text-slate-500">
              Chưa có ai bình luận vào tài liệu bạn đăng.
            </div>
          ) : (
            <section className="space-y-5">
              {docsWithComments.map((doc) => (
                <FeedbackThread
                  key={doc.id}
                  doc={doc}
                  onReply={(documentId, commentId, content) => {
                    const user = getCurrentUser();
                    if (!user) {
                      alert("Vui lòng đăng nhập để trả lời bình luận.");
                      navigate("/login");
                      return;
                    }
                    addDocumentReply(documentId, commentId, content, user.name);
                  }}
                />
              ))}
            </section>
          )}

          <div className="mt-6 flex items-center gap-3 rounded-[28px] bg-[linear-gradient(135deg,#111827,#1f2937)] px-5 py-4 text-white">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-orange-300">
              <FaCommentDots />
            </div>
            <p className="text-sm leading-6 text-white/70">
              Bình luận và trả lời sẽ tự cập nhật giữa các màn trong cùng ứng dụng.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
