import { useState } from "react";
import { loginUser } from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { RiShieldFlashFill, RiMailFill, RiLockPasswordFill, RiLoader4Line } from "react-icons/ri";

function Login() {
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await loginUser(form);
      localStorage.setItem("user", JSON.stringify(res.data));
      navigate("/");
    } catch (err) {
      alert("Invalid credentials");
    }
    setLoading(false);
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen text-white relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #060d1a 0%, #0b1426 60%, #080f1e 100%)" }}
    >
      {/* Background glow orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(249,115,22,0.06) 0%, transparent 70%)",
          transform: "translate(-50%,-50%)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(236,72,153,0.05) 0%, transparent 70%)",
          transform: "translate(50%,50%)",
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(249,115,22,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative w-full max-w-sm mx-4">
        {/* Logo */}
        <div className="text-center mb-8">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{
              background: "linear-gradient(135deg, #f97316, #ec4899)",
              boxShadow: "0 0 30px rgba(249,115,22,0.4)",
            }}
          >
            <RiShieldFlashFill className="text-white text-2xl" />
          </div>
          <h1
            className="text-2xl font-black"
            style={{
              background: "linear-gradient(90deg, #fb923c, #f472b6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            FinSentinel
          </h1>
          <p className="text-gray-600 text-xs mt-1 tracking-widest uppercase">
            AI Fraud Defense Platform
          </p>
        </div>

        {/* Card */}
        <div
          className="p-8 rounded-3xl"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(24px)",
            boxShadow: "0 25px 60px rgba(0,0,0,0.5), 0 0 40px rgba(249,115,22,0.05)",
          }}
        >
          <h2 className="text-xl font-black text-white mb-1">Welcome back</h2>
          <p className="text-gray-500 text-sm mb-7">Sign in to your account</p>

          {/* Email */}
          <div className="relative mb-4">
            <RiMailFill className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-sm" />
            <input
              type="email"
              placeholder="Email address"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full pl-11 pr-4 py-3.5 rounded-xl text-sm font-medium text-white placeholder-gray-600 transition-all duration-200 focus:outline-none"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
              onFocus={(e) => {
                e.target.style.border = "1px solid rgba(249,115,22,0.5)";
                e.target.style.boxShadow = "0 0 15px rgba(249,115,22,0.08)";
              }}
              onBlur={(e) => {
                e.target.style.border = "1px solid rgba(255,255,255,0.08)";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          {/* Password */}
          <div className="relative mb-6">
            <RiLockPasswordFill className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-sm" />
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full pl-11 pr-4 py-3.5 rounded-xl text-sm font-medium text-white placeholder-gray-600 transition-all duration-200 focus:outline-none"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
              onFocus={(e) => {
                e.target.style.border = "1px solid rgba(249,115,22,0.5)";
                e.target.style.boxShadow = "0 0 15px rgba(249,115,22,0.08)";
              }}
              onBlur={(e) => {
                e.target.style.border = "1px solid rgba(255,255,255,0.08)";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          <button
            onClick={handleLogin}
            disabled={loading}
            className="group w-full py-3.5 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] active:scale-95 disabled:opacity-60"
            style={{
              background: "linear-gradient(135deg, #f97316, #ec4899)",
              boxShadow: "0 0 25px rgba(249,115,22,0.3)",
            }}
          >
            {loading ? (
              <><RiLoader4Line className="animate-spin" /> Signing in...</>
            ) : (
              "Sign In"
            )}
          </button>

          <p className="mt-6 text-xs text-gray-500 text-center">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-bold transition-colors duration-200"
              style={{ color: "#fb923c" }}
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;