import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, loginUser, registerUser } from "../services/authService";

const initialForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (getCurrentUser()) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    setError("");
    setLoading(true);

    try {
      if (mode === "register") {
        if (!form.name.trim()) {
          throw new Error("Vui lòng nhập họ tên.");
        }
        if (form.password.length < 6) {
          throw new Error("Mật khẩu cần ít nhất 6 ký tự.");
        }
        if (form.password !== form.confirmPassword) {
          throw new Error("Mật khẩu nhập lại chưa khớp.");
        }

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
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4">
      <div className="w-full max-w-[440px] rounded-[32px] bg-white p-10 shadow-xl">
        <div className="mb-8 flex rounded-2xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={`flex-1 rounded-2xl px-4 py-3 text-sm font-bold transition ${
              mode === "login" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
            }`}
          >
            Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError("");
            }}
            className={`flex-1 rounded-2xl px-4 py-3 text-sm font-bold transition ${
              mode === "register" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
            }`}
          >
            Tạo tài khoản
          </button>
        </div>

        <h2 className="mb-2 text-center text-3xl font-black text-slate-900">
          {mode === "login" ? "Đăng nhập tài khoản" : "Tạo tài khoản mới"}
        </h2>
        <p className="mb-6 text-center text-slate-400">
          {mode === "login"
            ? "Đăng nhập như một web thật với phiên người dùng được lưu lại."
            : "Tạo tài khoản để đăng tài liệu, bình luận và trả lời bằng danh tính của bạn."}
        </p>

        <div className="space-y-4">
          {mode === "register" ? (
            <input
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="w-full rounded-2xl border border-slate-200 p-4 outline-none transition focus:border-blue-400"
              placeholder="Họ và tên"
            />
          ) : null}

          <input
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            className="w-full rounded-2xl border border-slate-200 p-4 outline-none transition focus:border-blue-400"
            placeholder="Email"
            type="email"
          />
          <input
            value={form.password}
            onChange={(e) => updateField("password", e.target.value)}
            type="password"
            className="w-full rounded-2xl border border-slate-200 p-4 outline-none transition focus:border-blue-400"
            placeholder="Mật khẩu"
          />

          {mode === "register" ? (
            <input
              value={form.confirmPassword}
              onChange={(e) => updateField("confirmPassword", e.target.value)}
              type="password"
              className="w-full rounded-2xl border border-slate-200 p-4 outline-none transition focus:border-blue-400"
              placeholder="Nhập lại mật khẩu"
            />
          ) : null}

          {error ? (
            <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
              {error}
            </div>
          ) : null}

          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="w-full rounded-2xl bg-blue-600 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Đang xử lý..."
              : mode === "login"
                ? "Đăng nhập"
                : "Tạo tài khoản"}
          </button>
        </div>

        <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
          Tài khoản demo: `demo@edushare.vn` / `123456`
        </div>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="mt-5 w-full text-sm text-slate-400 transition hover:text-blue-600"
        >
          ← Quay lại trang chủ
        </button>
      </div>
    </div>
  );
}
