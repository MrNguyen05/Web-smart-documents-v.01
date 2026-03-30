import { NavLink, useNavigate } from "react-router-dom";
import {
  FaCommentDots,
  FaFolderOpen,
  FaGraduationCap,
  FaHouse,
  FaUpload,
  FaUser,
} from "react-icons/fa6";

const navItems = [
  { to: "/", icon: FaHouse, label: "Trang chủ", exact: true },
  { to: "/library", icon: FaFolderOpen, label: "Tài liệu" },
  { to: "/upload", icon: FaUpload, label: "Đăng tải" },
  { to: "/feedback", icon: FaCommentDots, label: "Góp ý" },
];

function SidebarButton({ icon: Icon, label, active = false, onClick }) {
  return (
    <button type="button" onClick={onClick} className="group relative flex w-full items-center">
      <div
        className={`flex h-12 w-full items-center justify-center rounded-2xl border transition-all ${
          active
            ? "border-blue-200 bg-blue-600 text-white shadow-lg shadow-blue-100"
            : "border-transparent text-slate-400 hover:border-blue-100 hover:bg-blue-50 hover:text-blue-600"
        }`}
      >
        <Icon className="text-lg" />
      </div>
      <div className="pointer-events-none absolute left-20 -translate-x-2 whitespace-nowrap rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white opacity-0 shadow-xl transition-all group-hover:translate-x-0 group-hover:opacity-100">
        {label}
      </div>
    </button>
  );
}

function SidebarLink({ to, icon: Icon, label, exact = false }) {
  return (
    <NavLink to={to} end={exact} className="group relative flex w-full items-center">
      {({ isActive }) => (
        <>
          <div
            className={`flex h-12 w-full items-center justify-center rounded-2xl border transition-all ${
              isActive
                ? "border-blue-200 bg-blue-600 text-white shadow-lg shadow-blue-100"
                : "border-transparent text-slate-400 hover:border-blue-100 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            <Icon className="text-lg" />
          </div>
          <div className="pointer-events-none absolute left-20 -translate-x-2 whitespace-nowrap rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white opacity-0 shadow-xl transition-all group-hover:translate-x-0 group-hover:opacity-100">
            {label}
          </div>
        </>
      )}
    </NavLink>
  );
}

export default function AppSidebar() {
  const navigate = useNavigate();

  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-[88px] flex-col items-center border-r border-slate-100 bg-white py-8 shadow-sm">
      <div className="mb-12 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-100">
        <FaGraduationCap className="text-xl" />
      </div>

      <nav className="flex w-full flex-1 flex-col gap-6 px-4">
        {navItems.map((item) =>
          item.to ? (
            <SidebarLink
              key={item.label}
              to={item.to}
              icon={item.icon}
              label={item.label}
              exact={item.exact}
            />
          ) : (
            <SidebarButton key={item.label} icon={item.icon} label={item.label} />
          ),
        )}
      </nav>

      <button
        type="button"
        onClick={() => navigate("/login")}
        className="mt-auto flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white shadow transition hover:scale-105"
      >
        <FaUser />
      </button>
    </aside>
  );
}
