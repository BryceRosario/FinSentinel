import { useState } from "react";
import { loginUser } from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await loginUser(form);

      // 🔥 Save user
      localStorage.setItem("user", JSON.stringify(res.data));

      navigate("/");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0B1426] text-white">

      <div className="bg-[#111C44] p-8 rounded-2xl shadow-lg w-80">

        <h2 className="text-2xl font-bold mb-6 text-orange-400 text-center">
          Login
        </h2>

        <input
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="mb-3 p-2 w-full rounded bg-gray-800"
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="mb-4 p-2 w-full rounded bg-gray-800"
        />

        <button
          onClick={handleLogin}
          className="bg-orange-500 w-full py-2 rounded hover:bg-orange-600"
        >
          Login
        </button>

        <p className="mt-4 text-sm text-gray-400 text-center">
          Don't have an account?{" "}
          <Link to="/signup" className="text-orange-400">
            Sign up
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;