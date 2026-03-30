import { useEffect, useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaCommentDots,
  FaEnvelope,
  FaFolderOpen,
  FaGear,
  FaGraduationCap,
  FaHouse,
  FaRightFromBracket,
  FaStar,
  FaUpload,
  FaUserGroup,
  FaBell,
  FaHeart,
} from "react-icons/fa6";
import { getCurrentUser, logoutUser, subscribeAuth, getNotifications, subscribeNotifications } from "../services/authService";
import { getDocuments, subscribeDocuments } from "../services/documentService";

const navItems = [
  { to: "/", icon: FaHouse, label: "Trang chủ", exact: true },
  { to: "/library", icon: FaFolderOpen, label: "Tài liệu" },
  { to: "/upload", icon: FaUpload, label: "Đăng tải" },
  { to: "/feedback", icon: FaCommentDots, label: "Góp ý" },
];
const UI_PREFS_KEY = "edushare-ui-prefs";

function readPreferences() {
  if (typeof window === "undefined") {
    return { fontSize: "md", buttonSize: "md" };
  }

  try {
    const raw = window.localStorage.getItem(UI_PREFS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      fontSize: parsed.fontSize || "md",
      buttonSize: parsed.buttonSize || "md",
    };
  } catch {
    return { fontSize: "md", buttonSize: "md" };
  }
}

function DesktopNavLink({ to, icon: Icon, label, exact = false }) {
  return (
    <NavLink to={to} end={exact} className="group relative flex w-full items-center">
      {({ isActive }) => (
        <>
          <div
            className={`adaptive-icon-button flex h-12 w-full items-center justify-center rounded-2xl transition-all ${
              isActive
                ? "bg-white text-orange-500 shadow-sm"
                : "text-slate-400 hover:bg-white/10 hover:text-white"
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

function MobileNavLink({ to, icon: Icon, label, exact = false }) {
  return (
    <NavLink to={to} end={exact} className="flex-1">
      {({ isActive }) => (
        <div className="flex flex-col items-center gap-1">
          <div
            className={`adaptive-icon-button flex h-11 w-11 items-center justify-center rounded-2xl transition ${
              isActive ? "bg-white text-orange-500 shadow-sm" : "text-slate-400"
            }`}
          >
            <Icon className="text-base" />
          </div>
          <span className={`text-[11px] font-bold ${isActive ? "text-white" : "text-slate-400"}`}>
            {label}
          </span>
        </div>
      )}
    </NavLink>
  );
}

function ProfilePanel({
  currentUser,
  uploadedCount,
  reviewCount,
  followerCount,
  notifications,
  prefs,
  setPrefs,
  onLogout,
}) {
  const unreadCount = useMemo(() => notifications?.filter((n) => !n.read).length || 0, [notifications]);

  return (
    <div className="w-[320px] rounded-[28px] border border-white/10 bg-slate-950/95 p-5 text-white shadow-[0_30px_80px_rgba(15,23,42,0.5)] backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <div className="adaptive-icon-button flex h-14 w-14 items-center justify-center rounded-[20px] bg-gradient-to-br from-orange-500 to-orange-400 text-lg font-black text-white shadow-lg">
          {currentUser?.name?.[0]?.toUpperCase() || "S"}
        </div>
        <div>
          <p className="text-lg font-black">{currentUser?.name || "Khách"}</p>
          <p className="mt-1 text-sm text-white/65">{currentUser?.email || "Chưa đăng nhập"}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl bg-white/5 p-4">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-white/45">Theo dõi</p>
          <p className="mt-2 flex items-center gap-2 text-xl font-black">
            <FaUserGroup className="text-orange-300" />
            {followerCount}
          </p>
        </div>
        <div className="rounded-2xl bg-white/5 p-4">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-white/45">Đánh giá</p>
          <p className="mt-2 flex items-center gap-2 text-xl font-black">
            <FaStar className="text-orange-300" />
            {reviewCount}
          </p>
        </div>
      </div>

      {/* NOTIFICATIONS */}
      {notifications && notifications.length > 0 && (
        <div className="mt-4 rounded-2xl bg-white/5 p-4">
          <div className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-white/45">
            <FaBell className="text-orange-300" />
            Thông báo
            {unreadCount > 0 && <span className="ml-auto inline-block rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold">{unreadCount}</span>}
          </div>
          <div className="mt-3 space-y-2 max-h-40 overflow-y-auto">
            {notifications.slice(0, 5).map((notif) => (
              <div key={notif.id} className={`rounded-xl px-3 py-2 text-xs ${notif.read ? "bg-white/5" : "bg-orange-500/20 border border-orange-500/30"}`}>
                {notif.type === "follow" && (
                  <><FaHeart className="inline text-orange-300 mr-1" /> <span className="font-semibold">{notif.followerName}</span> vừa theo dõi bạn</>
                )}
                {notif.type === "comment" && (
                  <><FaCommentDots className="inline text-orange-300 mr-1" /> Có bình luận mới trên tài liệu của bạn</>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 space-y-3 text-sm text-white/75">
        <div className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3">
          <FaEnvelope className="text-orange-300" />
          <span>{currentUser?.email || "Vui lòng đăng nhập"}</span>
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3">
          <FaUpload className="text-orange-300" />
          <span>{uploadedCount} tài liệu đã đăng</span>
        </div>
      </div>

      <div className="mt-5 rounded-[24px] bg-white/5 p-4">
        <div className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-white/55">
          <FaGear className="text-orange-300" />
          Tùy chỉnh giao diện
        </div>

        <div className="mt-4 space-y-4 text-sm">
          <div>
            <p className="mb-2 font-bold text-white/75">Cỡ chữ</p>
            <div className="flex gap-2">
              {[
                { key: "sm", label: "Chữ nhỏ" },
                { key: "md", label: "Chữ vừa" },
                { key: "lg", label: "Chữ lớn" },
              ].map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setPrefs((prev) => ({ ...prev, fontSize: option.key }))}
                  className={`adaptive-button rounded-full px-3 py-2 text-xs font-bold transition ${
                    prefs.fontSize === option.key
                      ? "bg-orange-500 text-white"
                      : "bg-white/10 text-white/70 hover:bg-white/15"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 font-bold text-white/75">Cỡ nút</p>
            <div className="flex gap-2">
              {[
                { key: "sm", label: "Nút nhỏ" },
                { key: "md", label: "Nút vừa" },
                { key: "lg", label: "Nút lớn" },
              ].map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setPrefs((prev) => ({ ...prev, buttonSize: option.key }))}
                  className={`adaptive-button rounded-full px-3 py-2 text-xs font-bold transition ${
                    prefs.buttonSize === option.key
                      ? "bg-orange-500 text-white"
                      : "bg-white/10 text-white/70 hover:bg-white/15"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {currentUser ? (
        <button
          type="button"
          onClick={onLogout}
          className="adaptive-button mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 font-bold text-slate-900 transition hover:bg-orange-50 hover:text-orange-500"
        >
          <FaRightFromBracket />
          Đăng xuất
        </button>
      ) : null}
    </div>
  );
}

export default function AppSidebar() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser());
  const [documents, setDocuments] = useState(() => getDocuments());
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [prefs, setPrefs] = useState(() => readPreferences());

  useEffect(() => subscribeAuth(setCurrentUser), []);
  useEffect(() => subscribeDocuments(setDocuments), []);
  useEffect(() => {
    if (currentUser) {
      setNotifications(getNotifications(currentUser.id));
      return subscribeNotifications(setNotifications);
    }
  }, [currentUser]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(UI_PREFS_KEY, JSON.stringify(prefs));
    document.documentElement.dataset.fontSize = prefs.fontSize;
    document.documentElement.dataset.buttonSize = prefs.buttonSize;
  }, [prefs]);

  const uploadedByUser = useMemo(
    () =>
      documents.filter(
        (doc) => doc.collection === "uploaded" && currentUser && doc.author === currentUser.name,
      ),
    [documents, currentUser],
  );
  const reviewCount = uploadedByUser.reduce((sum, doc) => sum + (doc.comments?.length || 0), 0);
  const followerCount = reviewCount * 8 + uploadedByUser.length * 15 + 24;

  const handleAvatarClick = () => {
    if (!currentUser) {
      navigate("/login");
      return;
    }
    setIsProfileOpen((value) => !value);
  };

  const handleLogout = () => {
    logoutUser();
    setIsProfileOpen(false);
    navigate("/login");
  };

  return (
    <>
      <aside className="fixed left-0 top-0 z-50 hidden h-screen w-[96px] flex-col items-center border-r border-white/10 bg-black/30 py-4 backdrop-blur-xl md:flex">
        <div className="mb-6 flex flex-col items-center gap-3">
          <div className="adaptive-icon-button flex h-14 w-14 items-center justify-center rounded-[22px] bg-gradient-to-br from-neutral-950 via-neutral-900 to-orange-500 text-white shadow-[0_18px_40px_rgba(249,115,22,0.22)]">
            <FaGraduationCap className="text-xl" />
          </div>
          <div className="text-center">
            <p className="text-[11px] font-black uppercase tracking-[0.28em] text-slate-500">
              Edu
            </p>
            <p className="text-xs font-bold text-white">Share</p>
          </div>
        </div>

        <nav className="flex w-full flex-1 flex-col gap-6 px-4">
          {navItems.map((item) => (
            <DesktopNavLink
              key={item.label}
              to={item.to}
              icon={item.icon}
              label={item.label}
              exact={item.exact}
            />
          ))}
        </nav>

        <div className="relative mt-auto flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={handleAvatarClick}
            className="adaptive-icon-button flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-400 text-sm font-bold text-white shadow-lg transition hover:scale-105"
            title={currentUser ? currentUser.name : "Đăng nhập"}
          >
            {currentUser?.name?.[0]?.toUpperCase() || "S"}
          </button>

          {isProfileOpen ? (
            <div className="absolute bottom-0 left-20 z-[90]">
              <ProfilePanel
                currentUser={currentUser}
                uploadedCount={uploadedByUser.length}
                reviewCount={reviewCount}
                followerCount={followerCount}
                notifications={notifications}
                prefs={prefs}
                setPrefs={setPrefs}
                onLogout={handleLogout}
              />
            </div>
          ) : null}
        </div>
      </aside>

      <nav className="fixed inset-x-3 bottom-3 z-50 rounded-[28px] border border-white/10 bg-black/80 px-3 py-3 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl md:hidden">
        <div className="relative">
          <div className="flex items-end justify-between gap-1">
            {navItems.map((item) => (
              <MobileNavLink
                key={item.label}
                to={item.to}
                icon={item.icon}
                label={item.label}
                exact={item.exact}
              />
            ))}
            <button type="button" onClick={handleAvatarClick} className="flex-1">
              <div className="flex flex-col items-center gap-1">
                <div className="adaptive-icon-button flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-400 text-sm font-bold text-white shadow-lg">
                  {currentUser?.name?.[0]?.toUpperCase() || "S"}
                </div>
                <span className="text-[11px] font-bold text-slate-300">
                  {currentUser ? "Tài khoản" : "Login"}
                </span>
              </div>
            </button>
          </div>

          {isProfileOpen ? (
            <div className="absolute bottom-20 right-0 z-[90]">
              <ProfilePanel
                currentUser={currentUser}
                uploadedCount={uploadedByUser.length}
                reviewCount={reviewCount}
                followerCount={followerCount}
                notifications={notifications}
                prefs={prefs}
                setPrefs={setPrefs}
                onLogout={handleLogout}
              />
            </div>
          ) : null}
        </div>
      </nav>
    </>
  );
}
