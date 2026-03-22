import { useState } from "react";
import { signupUser } from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      await signupUser(form);
      alert("Signup successful!");
      navigate("/login");
    } catch (err) {
      alert("Signup failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0B1426] text-white">

      <div className="bg-[#111C44] p-8 rounded-2xl shadow-lg w-80">

        <h2 className="text-2xl font-bold mb-6 text-orange-400 text-center">
          Create Account
        </h2>

        <input
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="mb-3 p-2 w-full rounded bg-gray-800"
        />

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
          onClick={handleSignup}
          className="bg-orange-500 w-full py-2 rounded hover:bg-orange-600"
        >
          Sign Up
        </button>

        <p className="mt-4 text-sm text-gray-400 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-orange-400">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;