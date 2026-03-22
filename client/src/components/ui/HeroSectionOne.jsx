import { motion } from "framer-motion";

export function HeroSectionOne() {
  return (
    <div className="min-h-screen bg-[#0B1426] text-white">

      {/* Navbar */}
      <div className="w-full flex justify-between items-center px-6 py-4 border-b border-gray-800">
        <h1 className="text-xl font-bold text-orange-400">
          FinSentinel
        </h1>

        <button className="bg-orange-500 px-4 py-1 rounded-lg hover:bg-orange-600">
          Login
        </button>
      </div>

      {/* Hero */}
      <div className="flex flex-col items-center justify-center text-center px-4 py-20">

        {/* ✅ THIS PART FIXES YOUR ERROR */}
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
  {"AI Powered Fraud Detection"
    .split(" ")
    .map((word, index) => (
      <motion.span
        key={index}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        className="mr-2 inline-block text-orange-400"
      >
        {word}
      </motion.span>
    ))}
</h1>

        <motion.p
          className="text-gray-400 max-w-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Detect fraud in real-time using AI-powered analytics.
        </motion.p>

      </div>
    </div>
  );
}