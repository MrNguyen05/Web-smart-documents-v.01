import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaEye, FaEyeSlash, FaLock, FaUser } from "react-icons/fa6";
import { getCurrentUser, loginUser, registerUser } from "../services/authService";

const initialForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const demoCredentials = {
  email: "demo@edushare.vn",
  password: "123456",
};

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (getCurrentUser()) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const title = useMemo(
    () => (mode === "login" ? "Đăng nhập tài khoản" : "Tạo tài khoản mới"),
    [mode],
  );

  const description = useMemo(
    () =>
      mode === "login"
        ? "Đăng nhập nhanh để vào thư viện, đăng tải tài liệu và dùng chatbot AI."
        : "Tạo tài khoản để bình luận, trả lời góp ý và quản lý tài liệu bằng tên của bạn.",
    [mode],
  );

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError("");
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const fillDemoAccount = () => {
    setMode("login");
    setForm((prev) => ({
      ...prev,
      email: demoCredentials.email,
      password: demoCredentials.password,
    }));
    setError("");
  };

  const validateForm = () => {
    if (mode === "register" && !form.name.trim()) {
      throw new Error("Vui lòng nhập họ tên.");
    }

    if (!form.email.trim()) {
      throw new Error("Vui lòng nhập email.");
    }

    if (!isValidEmail(form.email)) {
      throw new Error("Email chưa đúng định dạng.");
    }

    if (!form.password) {
      throw new Error("Vui lòng nhập mật khẩu.");
    }

    if (form.password.length < 6) {
      throw new Error("Mật khẩu cần ít nhất 6 ký tự.");
    }

    if (mode === "register" && form.password !== form.confirmPassword) {
      throw new Error("Mật khẩu nhập lại chưa khớp.");
    }
  };

  const handleSubmit = (event) => {
    event?.preventDefault();
    setError("");
    setLoading(true);

    try {
      validateForm();

      if (mode === "register") {
        registerUser({
          name: form.name,
          email: form.email,
          password: form.password,
        });
      } else {
        loginUser({ email: form.email, password: form.password });
      }

      setForm(initialForm);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message || "Không thể đăng nhập lúc này.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="dashboard-shell topo-panel w-full max-w-5xl rounded-[42px] border p-5 lg:p-8">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <section className="rounded-[32px] bg-neutral-950 p-8 text-white lg:p-10">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-orange-300">
              EduShare Access
            </p>
            <h1 className="mt-4 text-4xl font-black leading-tight lg:text-5xl">
              {mode === "login" ? "Chào mừng bạn quay lại" : "Bắt đầu tài khoản mới"}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/70">{description}</p>

            <div className="mt-8 space-y-4">
              <div className="rounded-[28px] bg-white/5 p-5">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-white/40">
                  Demo account
                </p>
                <p className="mt-3 font-bold">{demoCredentials.email}</p>
                <p className="mt-1 text-sm text-white/55">{demoCredentials.password}</p>
                <button
                  type="button"
                  onClick={fillDemoAccount}
                  className="mt-4 rounded-2xl bg-orange-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
                >
                  Điền tài khoản demo
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[28px] bg-white/5 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-white/40">
                    Thao tác
                  </p>
                  <p className="mt-3 font-bold">Đăng tài liệu và phản hồi bình luận</p>
                </div>
                <div className="rounded-[28px] bg-orange-500 p-5 text-white">
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-white/70">
                    Hỗ trợ
                  </p>
                  <p className="mt-3 font-bold">Dùng chatbot AI để tìm tài liệu nhanh hơn</p>
                </div>
              </div>
            </div>
          </section>

          <section className="app-card p-8 lg:p-10">
            <div className="mb-8 flex rounded-2xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => switchMode("login")}
                className={`flex-1 rounded-2xl px-4 py-3 text-sm font-bold transition ${
                  mode === "login" ? "bg-neutral-950 text-white shadow-sm" : "text-slate-500"
                }`}
              >
                Đăng nhập
              </button>
              <button
                type="button"
                onClick={() => switchMode("register")}
                className={`flex-1 rounded-2xl px-4 py-3 text-sm font-bold transition ${
                  mode === "register" ? "bg-orange-500 text-white shadow-sm" : "text-slate-500"
                }`}
              >
                Tạo tài khoản
              </button>
            </div>

            <div>
              <h2 className="text-3xl font-black text-slate-950">{title}</h2>
              <p className="mt-2 text-slate-400">{description}</p>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              {mode === "register" ? (
                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                  <input
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className="app-input pl-11"
                    placeholder="Họ và tên"
                  />
                </div>
              ) : null}

              <input
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                className="app-input"
                placeholder="Email"
                type="email"
              />

              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                <input
                  value={form.password}
                  onChange={(e) => updateField("password", e.target.value)}
                  type={showPassword ? "text" : "password"}
                  className="app-input pl-11 pr-12"
                  placeholder="Mật khẩu"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-orange-500"
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              {mode === "register" ? (
                <div className="relative">
                  <input
                    value={form.confirmPassword}
                    onChange={(e) => updateField("confirmPassword", e.target.value)}
                    type={showConfirmPassword ? "text" : "password"}
                    className="app-input pr-12"
                    placeholder="Nhập lại mật khẩu"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-orange-500"
                    aria-label={showConfirmPassword ? "Ẩn mật khẩu xác nhận" : "Hiện mật khẩu xác nhận"}
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              ) : null}

              {error ? (
                <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                  {error}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-orange-500 py-4 font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Đang xử lý..." : mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}
              </button>
            </form>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-orange-500"
            >
              <FaArrowLeft />
              Quay lại trang chủ
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
