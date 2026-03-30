import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaCommentDots, FaReply } from "react-icons/fa6";
import AppSidebar from "../components/AppSidebar";
import { getCurrentUser } from "../services/authService";
import { addDocumentReply, getDocuments, subscribeDocuments } from "../services/documentService";

function FeedbackThread({ doc, onReply }) {
  const [replyDrafts, setReplyDrafts] = useState({});

  return (
    <article className="rounded-[32px] bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.24em] text-blue-600">
            {doc.school}
          </p>
          <h3 className="mt-2 text-2xl font-black text-slate-900">{doc.title}</h3>
          <p className="mt-2 text-sm text-slate-400">
            {doc.comments.length} bình luận · {doc.views} lượt xem · {doc.rating} sao
          </p>
        </div>

        <Link
          to={`/doc/${doc.id}`}
          className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
        >
          Xem file
        </Link>
      </div>

      <div className="mt-6 space-y-4">
        {doc.comments.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 p-4 text-sm text-slate-400">
            Tài liệu này chưa có bình luận nào.
          </div>
        ) : (
          doc.comments.map((comment) => (
            <div key={comment.id} className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm font-bold text-slate-800">
                {comment.author}
                <span className="ml-2 text-xs font-normal text-slate-400">{comment.time}</span>
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{comment.content}</p>

              {comment.replies.length > 0 ? (
                <div className="mt-4 space-y-3 border-l-2 border-blue-100 pl-4">
                  {comment.replies.map((reply) => (
                    <div key={reply.id} className="rounded-2xl bg-white p-3">
                      <p className="text-sm font-bold text-slate-800">
                        {reply.author}
                        <span className="ml-2 text-xs font-normal text-slate-400">
                          {reply.time}
                        </span>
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
                  className="w-full rounded-2xl bg-white p-3 text-sm text-slate-700 outline-none transition focus:ring-2 focus:ring-blue-100"
                />
                <button
                  type="button"
                  onClick={() => {
                    const content = (replyDrafts[comment.id] || "").trim();
                    if (!content) return;
                    onReply(doc.id, comment.id, content);
                    setReplyDrafts((prev) => ({ ...prev, [comment.id]: "" }));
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
    <div className="min-h-screen bg-slate-50">
      <AppSidebar />

      <main className="ml-[88px] p-8 lg:p-10">
        <div className="mx-auto max-w-7xl space-y-8">
          <section className="rounded-[36px] bg-white p-8 shadow-sm lg:p-10">
            <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.28em] text-blue-600">
                  Góp ý tài liệu
                </p>
                <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-900">
                  Gom comment của các file <span className="text-blue-600">bạn đã đăng</span>
                </h1>
                <p className="mt-3 max-w-2xl text-slate-500">
                  Bạn có thể xem và trả lời tập trung tại đây. Các màn còn lại vẫn giữ nguyên.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-[28px] border border-slate-100 bg-slate-50 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">
                    Tài liệu đã đăng
                  </p>
                  <p className="mt-3 text-3xl font-black text-slate-900">{uploadedDocs.length}</p>
                </div>
                <div className="rounded-[28px] border border-slate-100 bg-slate-50 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">
                    Có bình luận
                  </p>
                  <p className="mt-3 text-3xl font-black text-slate-900">
                    {docsWithComments.length}
                  </p>
                </div>
                <div className="rounded-[28px] border border-slate-100 bg-slate-50 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">
                    Tổng comment
                  </p>
                  <p className="mt-3 text-3xl font-black text-slate-900">{totalComments}</p>
                </div>
              </div>
            </div>
          </section>

          {uploadedDocs.length === 0 ? (
            <div className="rounded-[32px] border border-dashed border-slate-200 bg-white p-12 text-center text-slate-500 shadow-sm">
              Bạn chưa đăng tài liệu nào nên chưa có comment để gom tại đây.
            </div>
          ) : docsWithComments.length === 0 ? (
            <div className="rounded-[32px] border border-dashed border-slate-200 bg-white p-12 text-center text-slate-500 shadow-sm">
              Chưa có ai bình luận vào tài liệu bạn đăng.
            </div>
          ) : (
            <section className="space-y-6">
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

          <section className="rounded-[32px] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <FaCommentDots />
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-900">Lưu ý đồng bộ</h2>
                <p className="text-sm text-slate-500">
                  Comment và trả lời sẽ tự cập nhật giữa các màn trong cùng ứng dụng.
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-500">
              Dữ liệu hiện đang lưu bằng `localStorage`, nên việc tự hiện cho người dùng khác chỉ
              có tác dụng trong cùng trình duyệt hoặc các tab trên cùng máy. Nếu bạn muốn mọi
              người trên thiết bị khác cùng thấy ngay, mình cần nối thêm backend/database.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
