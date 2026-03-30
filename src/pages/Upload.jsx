import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaChartSimple,
  FaCommentDots,
  FaEye,
  FaPlus,
  FaUpload,
} from "react-icons/fa6";
import { getCurrentUser } from "../services/authService";
import { addDocument, getDocuments, subscribeDocuments } from "../services/documentService";
import AppSidebar from "../components/AppSidebar";
import UploadCard from "../components/UploadCard";
import UploadModal from "../components/UploadModal";

export default function Upload() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [files, setFiles] = useState(() =>
    getDocuments().filter((doc) => doc.collection === "uploaded"),
  );
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser());

  useEffect(() => {
    document.body.classList.toggle("modal-active", isOpen);

    return () => {
      document.body.classList.remove("modal-active");
    };
  }, [isOpen]);

  useEffect(() => {
    return subscribeDocuments((documents) => {
      setFiles(documents.filter((doc) => doc.collection === "uploaded"));
    });
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentUser(getCurrentUser());
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  const handleUpload = (data) => {
    const user = getCurrentUser();
    if (!user) {
      alert("Vui lòng đăng nhập trước khi đăng tải tài liệu.");
      setIsOpen(false);
      navigate("/login");
      return;
    }

    addDocument({
      title: data.title,
      fileName: data.fileName,
      description: data.desc,
      summary: data.desc,
      school: data.school,
      category: data.school || "Khác",
      type: data.fileName?.toLowerCase().endsWith(".docx") ? "docx" : "pdf",
      author: user.name,
    });
  };

  const stats = useMemo(
    () => ({
      total: files.length,
      comments: files.reduce((sum, file) => sum + (file.comments?.length || 0), 0),
      views: files.reduce((sum, file) => sum + (Number.parseFloat(file.views) || 0), 0),
    }),
    [files],
  );

  return (
    <div className="relative flex min-h-screen bg-slate-50">
      <AppSidebar />

      <main className="ml-[88px] flex-1 p-8 pb-32 lg:p-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl font-black tracking-tight text-slate-900">
                Quản lý <span className="text-blue-600">Đăng tải</span>
              </h1>
              <p className="mt-1 font-medium text-slate-400">
                {currentUser
                  ? `Đăng tài liệu với tài khoản ${currentUser.name}`
                  : "Theo dõi hiệu suất tài liệu của bạn"}
              </p>
            </div>

            <div className="hidden items-center gap-3 lg:flex">
              <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                  <FaUpload className="text-blue-600" />
                  Đã đăng
                </p>
                <p className="mt-2 text-2xl font-black text-slate-900">{stats.total}</p>
              </div>
              <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                  <FaCommentDots className="text-blue-600" />
                  Bình luận
                </p>
                <p className="mt-2 text-2xl font-black text-slate-900">{stats.comments}</p>
              </div>
              <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                  <FaEye className="text-blue-600" />
                  Lượt xem
                </p>
                <p className="mt-2 text-2xl font-black text-slate-900">{stats.views}</p>
              </div>
            </div>
          </div>

          {files.length === 0 ? (
            <div className="rounded-[32px] border border-dashed border-slate-200 bg-white p-12 text-center text-slate-500 shadow-sm">
              Chưa có tài liệu nào trong mục đăng tải. Hãy nhấn nút `+` để thêm tài liệu mới.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {files.map((file) => (
                <UploadCard key={file.id} file={file} />
              ))}
            </div>
          )}
        </div>
      </main>

      <div className="fixed bottom-8 right-8 z-[60]">
        <button
          type="button"
          onClick={() => {
            if (!getCurrentUser()) {
              alert("Vui lòng đăng nhập trước khi đăng tải tài liệu.");
              navigate("/login");
              return;
            }
            setIsOpen(true);
          }}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white shadow-2xl shadow-blue-200 transition-all duration-300 hover:rotate-90 hover:scale-110"
        >
          <FaPlus className="text-2xl" />
        </button>
      </div>

      <UploadModal isOpen={isOpen} setIsOpen={setIsOpen} onUpload={handleUpload} />
    </div>
  );
}
