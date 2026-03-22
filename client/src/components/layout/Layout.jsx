import Navbar from "../common/Navbar";

function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-[#0B1426] text-white">

      {/* Sidebar */}
      <div className="w-64 bg-[#0A0F2C] p-6 border-r border-gray-800">

        <h1 className="text-2xl font-bold text-orange-400 mb-10">
          FinSentinel
        </h1>

        <Navbar />

      </div>

      {/* Content */}
      <div className="flex-1 p-8">
        {children}
      </div>

    </div>
  );
}

export default Layout;