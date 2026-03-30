import { useNavigate } from "react-router-dom";
import { FaCommentDots, FaRegEye, FaRegStar } from "react-icons/fa6";

export default function UploadCard({ file }) {
  const navigate = useNavigate();
  const latestFeedback = file.comments?.[file.comments.length - 1] || null;
  const displayDate = file.time || file.uploadDate;
  const displayCategory = file.category || file.school || "Khác";

  return (
    <article className="app-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
      <div className="flex flex-col gap-6 md:flex-row">
        <div className="flex h-32 w-full items-center justify-center rounded-[28px] bg-slate-50 md:w-48">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-orange-500">
            <span className="text-2xl font-black">{file.type?.toUpperCase() || "PDF"}</span>
          </div>
        </div>

        <div className="flex-1">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <span className="rounded-full bg-orange-100 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-600">
                {displayCategory}
              </span>
              <button
                type="button"
                onClick={() => navigate(`/doc/${file.id}`)}
                className="mt-3 block text-left text-xl font-bold text-slate-950 transition hover:text-orange-500"
              >
                {file.title}
              </button>
              <p className="text-sm text-slate-400">Ngày đăng: {displayDate}</p>
              {file.summary ? (
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">{file.summary}</p>
              ) : null}
            </div>

            <div className="flex gap-6 text-sm font-bold text-slate-600">
              <span className="flex items-center gap-2">
                <FaRegEye className="text-orange-500" />
                {file.views}
              </span>
              <span className="flex items-center gap-2">
                <FaRegStar className="text-orange-500" />
                {file.rating}
              </span>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-6">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-slate-400">
              Góp ý mới nhất
            </p>

            {latestFeedback ? (
              <div className="flex items-start gap-3 rounded-[24px] bg-slate-50 p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-700">
                  {latestFeedback.author
                    .split(" ")
                    .slice(-2)
                    .map((part) => part[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    {latestFeedback.author}
                    <span className="ml-2 text-xs font-normal text-slate-400">
                      {latestFeedback.time}
                    </span>
                  </p>
                  <p className="text-sm text-slate-600">{latestFeedback.content}</p>
                </div>
              </div>
            ) : (
              <div className="rounded-[24px] border border-dashed border-slate-200 p-4 text-sm text-slate-400">
                Chưa có góp ý nào cho tài liệu này.
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate(`/doc/${file.id}`)}
                className="rounded-2xl bg-orange-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                Xem tài liệu
              </button>
              <button
                type="button"
                onClick={() => navigate(`/doc/${file.id}`)}
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-orange-50 hover:text-orange-600"
              >
                <FaCommentDots />
                Xem và trả lời bình luận
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
