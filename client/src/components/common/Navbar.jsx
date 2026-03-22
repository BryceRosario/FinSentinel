import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const linkClass =
    "block p-2 rounded-lg hover:bg-[#111C44] transition";

  return (
    <div className="flex flex-col gap-3 text-gray-300">

      <Link to="/" className={linkClass}>
        🏠 Home
      </Link>

      <Link to="/dashboard" className={linkClass}>
        📊 Dashboard
      </Link>

      <Link to="/transactions" className={linkClass}>
        💳 Transactions
      </Link>

      <button
        onClick={() => {
          localStorage.removeItem("user");
          navigate("/login");
        }}
        className="mt-8 text-red-400 hover:text-red-500"
      >
        Logout
      </button>

    </div>
  );
}

export default Navbar;