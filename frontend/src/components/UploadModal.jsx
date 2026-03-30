import { useState } from "react";
import { FaPaperPlane, FaUpload, FaXmark } from "react-icons/fa6";

export default function UploadModal({ isOpen, setIsOpen, onUpload }) {
  const [data, setData] = useState({
    title: "",
    desc: "",
    school: "",
    file: null,
  });

  if (!isOpen) return null;

  const closeModal = () => setIsOpen(false);

  const handleSubmit = () => {
    if (!data.title || !data.file) {
      alert("Vui lòng nhập tên tài liệu và chọn file.");
      return;
    }

    onUpload({
      title: data.title,
      fileName: data.file.name,
      desc: data.desc,
      school: data.school,
    });

    setData({
      title: "",
      desc: "",
      school: "",
      file: null,
    });
    closeModal();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/65 backdrop-blur-sm" onClick={closeModal} />

      <div className="relative w-full max-w-2xl overflow-hidden rounded-[3rem] bg-white shadow-[0_40px_100px_rgba(0,0,0,0.4)]">
        <div className="bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.2),transparent_35%),linear-gradient(180deg,#ffffff,#f8fafc)] p-6 sm:p-10">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-orange-500">Upload</p>
              <h2 className="mt-2 text-2xl font-black text-slate-950">Đăng tải tài liệu mới</h2>
            </div>
            <button
              type="button"
              onClick={closeModal}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-500 transition-all hover:bg-orange-50 hover:text-orange-500"
            >
              <FaXmark />
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <label className="mb-3 block text-sm font-black uppercase tracking-[0.24em] text-slate-400">
                1. File tài liệu
              </label>
              <label className="group block cursor-pointer rounded-3xl border-2 border-dashed border-slate-200 p-8 text-center transition-colors hover:border-orange-400">
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => setData({ ...data, file: e.target.files?.[0] || null })}
                />
                <FaUpload className="mx-auto mb-3 text-3xl text-slate-300 transition-colors group-hover:text-orange-500" />
                <p className="text-sm font-bold text-slate-500">
                  {data.file ? data.file.name : "Kéo thả hoặc click để chọn file"}
                </p>
              </label>
            </div>

            <div>
              <label className="mb-3 block text-sm font-black uppercase tracking-[0.24em] text-slate-400">
                2. Tên tài liệu
              </label>
              <input
                value={data.title}
                onChange={(e) => setData({ ...data, title: e.target.value })}
                placeholder="Ví dụ: Giải tích 1 - Chuỗi và Tích phân"
                className="app-input"
              />
            </div>

            <div>
              <label className="mb-3 block text-sm font-black uppercase tracking-[0.24em] text-slate-400">
                3. Mô tả tài liệu
              </label>
              <textarea
                placeholder="Nhập tóm tắt nội dung tài liệu..."
                value={data.desc}
                onChange={(e) => setData({ ...data, desc: e.target.value })}
                className="app-input"
                rows="3"
              />
            </div>

            <div>
              <label className="mb-3 block text-sm font-black uppercase tracking-[0.24em] text-slate-400">
                4. Phân loại
              </label>
              <select
                value={data.school}
                onChange={(e) => setData({ ...data, school: e.target.value })}
                className="app-input font-bold"
              >
                <option value="">Chọn danh mục</option>
                <option value="Đại học Bách Khoa">Đại học Bách Khoa</option>
                <option value="Đại học Kinh tế Quốc dân">Đại học Kinh tế Quốc dân</option>
                <option value="Trung học Phổ thông">Trung học Phổ thông</option>
                <option value="Khác">Khác</option>
              </select>
            </div>

            <div className="flex flex-col gap-4 pt-4 sm:flex-row">
              <button
                type="button"
                onClick={handleSubmit}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-orange-500 py-4 font-bold text-white shadow-[0_20px_40px_rgba(249,115,22,0.22)] transition-all hover:bg-orange-600 active:scale-95"
              >
                <FaPaperPlane />
                Đăng tải ngay
              </button>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-2xl bg-slate-100 px-8 py-4 font-bold text-slate-600 transition-all hover:bg-slate-200"
              >
                Thoát
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
