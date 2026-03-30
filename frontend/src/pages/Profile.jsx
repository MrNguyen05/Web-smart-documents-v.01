import { FaCircleUser, FaEnvelope, FaFolderOpen, FaUpload } from "react-icons/fa6";
import AppSidebar from "../components/AppSidebar";
import { getCurrentUser } from "../services/authService";
import { getDocuments } from "../services/documentService";

export default function Profile() {
  const currentUser = getCurrentUser();
  const documents = getDocuments();
  const uploaded = documents.filter((doc) => doc.collection === "uploaded");

  return (
    <div className="app-page">
      <AppSidebar />

      <main className="app-main">
        <div className="dashboard-shell topo-panel app-shell">
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <section className="app-card p-8 lg:p-10">
              <p className="text-sm font-black uppercase tracking-[0.28em] text-orange-500">Profile</p>
              <h1 className="mt-3 text-4xl font-black text-slate-950">Trang cá nhân</h1>
              <p className="mt-4 text-base leading-7 text-slate-500">
                Màn này đã được làm gọn lại để cùng tone với Home và chỉ giữ thông tin chính của người dùng.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="app-soft-card p-5">
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">Họ tên</p>
                  <p className="mt-3 text-xl font-black text-slate-950">{currentUser?.name || "Khách"}</p>
                </div>
                <div className="app-soft-card p-5">
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">Email</p>
                  <p className="mt-3 text-xl font-black text-slate-950">{currentUser?.email || "Chưa đăng nhập"}</p>
                </div>
              </div>
            </section>

            <aside className="rounded-[34px] bg-neutral-950 p-6 text-white">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/10 text-2xl text-orange-300">
                <FaCircleUser />
              </div>
              <h2 className="mt-5 text-2xl font-black">Tóm tắt</h2>
              <div className="mt-6 space-y-4 text-sm text-white/75">
                <div className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-4">
                  <FaEnvelope className="text-orange-300" />
                  <span>{currentUser?.email || "Chưa có phiên đăng nhập"}</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-4">
                  <FaUpload className="text-orange-300" />
                  <span>{uploaded.length} tài liệu đã đăng</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-4">
                  <FaFolderOpen className="text-orange-300" />
                  <span>{documents.length} tài liệu trong hệ thống</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
