import { NavLink, useNavigate } from "react-router-dom";
import {
  RiShieldFlashFill,
  RiDashboardFill,
  RiExchangeDollarFill,
  RiGlobeFill,
  RiLogoutBoxRLine,
  RiRadarFill,
} from "react-icons/ri";

const navItems = [
  { to: "/", label: "Home", icon: RiGlobeFill },
  { to: "/dashboard", label: "Dashboard", icon: RiDashboardFill },
  { to: "/transactions", label: "Transactions", icon: RiExchangeDollarFill },
];

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside
      className="fixed top-0 left-0 h-screen w-64 flex flex-col z-50"
      style={{
        background: "linear-gradient(180deg, #080f1f 0%, #0d1628 100%)",
        borderRight: "1px solid rgba(251,146,60,0.12)",
        boxShadow: "4px 0 32px rgba(0,0,0,0.6)",
      }}
    >
      {/* Logo */}
      <div className="px-6 py-7 flex items-center gap-3 border-b border-orange-400/10">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: "linear-gradient(135deg, #f97316, #ec4899)",
            boxShadow: "0 0 18px rgba(249,115,22,0.5)",
          }}
        >
          <RiShieldFlashFill className="text-white text-lg" />
        </div>
        <div>
          <span
            className="text-lg font-black tracking-wide"
            style={{
              background: "linear-gradient(90deg, #fb923c, #f472b6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            FinSentinel
          </span>
          <p className="text-[10px] text-gray-500 tracking-widest uppercase -mt-0.5">
            AI Fraud Defense
          </p>
        </div>
      </div>

      {/* Live indicator */}
      <div
        className="mx-4 mt-4 mb-2 px-3 py-2 rounded-lg flex items-center gap-2"
        style={{
          background: "rgba(34,197,94,0.08)",
          border: "1px solid rgba(34,197,94,0.15)",
        }}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
        </span>
        <span className="text-xs text-green-400 font-semibold tracking-wider">
          SYSTEM ACTIVE
        </span>
        <RiRadarFill className="ml-auto text-green-400/50 text-sm animate-pulse" />
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <p className="text-[10px] text-gray-600 font-semibold tracking-widest uppercase px-3 mb-3">
          Navigation
        </p>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all duration-200 relative overflow-hidden ${
                isActive
                  ? "text-white"
                  : "text-gray-500 hover:text-gray-200 hover:bg-white/5"
              }`
            }
            style={({ isActive }) =>
              isActive
                ? {
                    background:
                      "linear-gradient(90deg, rgba(249,115,22,0.18), rgba(236,72,153,0.06))",
                    border: "1px solid rgba(249,115,22,0.22)",
                    boxShadow: "0 0 20px rgba(249,115,22,0.08)",
                  }
                : {}
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-r"
                    style={{
                      background: "linear-gradient(180deg, #f97316, #ec4899)",
                    }}
                  />
                )}
                <Icon
                  className={`text-lg transition-all duration-200 ${
                    isActive
                      ? "text-orange-400"
                      : "text-gray-600 group-hover:text-gray-300"
                  }`}
                  style={
                    isActive
                      ? { filter: "drop-shadow(0 0 6px rgba(249,115,22,0.6))" }
                      : {}
                  }
                />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-orange-400/10">
        <div className="flex items-center gap-3 px-3 mb-3">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-xs font-bold text-white">
            A
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-300">Admin</p>
            <p className="text-[10px] text-gray-600">admin@finsentinel.ai</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="group w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:text-red-400 transition-all duration-200 hover:bg-red-500/10"
        >
          <RiLogoutBoxRLine className="text-lg group-hover:text-red-400 transition-colors duration-200" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}

export default Navbar;