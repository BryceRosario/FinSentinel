import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div
      className="flex min-h-screen"
      style={{ background: "linear-gradient(135deg, #060d1a 0%, #0b1426 60%, #080f1e 100%)" }}
    >
      {/* Sidebar */}
      <Navbar />

      {/* Main Content */}
      <main
        className="flex-1 ml-64 min-h-screen overflow-y-auto"
        style={{ background: "transparent" }}
      >
        {/* Subtle grid overlay */}
        <div
          className="fixed inset-0 ml-64 pointer-events-none z-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(249,115,22,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.03) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Ambient glow top-right */}
        <div
          className="fixed top-0 right-0 w-96 h-96 pointer-events-none z-0"
          style={{
            background:
              "radial-gradient(circle at 80% 10%, rgba(249,115,22,0.07) 0%, transparent 60%)",
          }}
        />

        <div className="relative z-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default Layout;