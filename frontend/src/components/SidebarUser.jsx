import { useState } from "react";

function SidebarUser() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-auto relative">
      {/* AVATAR */}
      <div
        onClick={() => setOpen(!open)}
        className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center rounded-xl cursor-pointer"
      >
        S
      </div>

      {/* DROPDOWN */}
      {open && (
        <div className="absolute left-16 bottom-0 bg-white shadow-xl rounded-xl p-3 w-40">
          <button className="block w-full text-left px-2 py-2 hover:bg-gray-100 rounded">
            Đăng nhập
          </button>
          <button className="block w-full text-left px-2 py-2 hover:bg-gray-100 rounded">
            Hồ sơ
          </button>
          <button className="block w-full text-left px-2 py-2 text-red-500 hover:bg-gray-100 rounded">
            Đăng xuất
          </button>
        </div>
      )}
    </div>
  );
}

export default SidebarUser;