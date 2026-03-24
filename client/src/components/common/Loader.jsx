import { RiShieldFlashFill } from "react-icons/ri";

export default function Loader({ fullscreen = true, message = "Loading..." }) {
  const wrapper = fullscreen
    ? "fixed inset-0 z-50 flex flex-col items-center justify-center"
    : "flex flex-col items-center justify-center py-16";

  return (
    <div
      className={wrapper}
      style={fullscreen ? { background: "rgba(6,13,26,0.95)", backdropFilter: "blur(12px)" } : {}}
    >
      {/* Outer ring */}
      <div className="relative flex items-center justify-center mb-5">
        <div
          className="w-16 h-16 rounded-full animate-spin"
          style={{
            border: "2px solid transparent",
            borderTopColor: "#f97316",
            borderRightColor: "rgba(249,115,22,0.3)",
          }}
        />
        {/* Inner ring */}
        <div
          className="absolute w-10 h-10 rounded-full animate-spin"
          style={{
            border: "2px solid transparent",
            borderTopColor: "#ec4899",
            borderLeftColor: "rgba(236,72,153,0.3)",
            animationDirection: "reverse",
            animationDuration: "0.8s",
          }}
        />
        {/* Center icon */}
        <div
          className="absolute w-7 h-7 rounded-xl flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, #f97316, #ec4899)",
            boxShadow: "0 0 16px rgba(249,115,22,0.5)",
          }}
        >
          <RiShieldFlashFill className="text-white text-sm" />
        </div>
      </div>

      <p
        className="text-sm font-semibold"
        style={{
          background: "linear-gradient(90deg, #fb923c, #f472b6)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {message}
      </p>
      <p className="text-xs text-gray-700 mt-1 tracking-widest uppercase">
        FinSentinel AI
      </p>
    </div>
  );
}