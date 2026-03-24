import RiskBadge from "./RiskBadge";
import { RiAlertFill, RiShieldCheckFill, RiTimeLine } from "react-icons/ri";

/**
 * TransactionCard
 * Props: transaction object { _id, amount, riskScore, isFraud, createdAt?, location?, device? }
 */
export default function TransactionCard({ transaction: t }) {
  if (!t) return null;

  return (
    <div
      className="rounded-2xl p-4 transition-all duration-300 hover:scale-[1.01] hover:bg-white/[0.04] cursor-default"
      style={{
        background: "rgba(255,255,255,0.025)",
        border: t.isFraud
          ? "1px solid rgba(244,63,94,0.18)"
          : "1px solid rgba(255,255,255,0.06)",
        boxShadow: t.isFraud
          ? "0 0 20px rgba(244,63,94,0.07)"
          : "0 4px 16px rgba(0,0,0,0.2)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="flex items-center justify-between gap-3">

        {/* Icon + Amount */}
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: t.isFraud ? "rgba(244,63,94,0.12)" : "rgba(34,197,94,0.1)",
              border: t.isFraud ? "1px solid rgba(244,63,94,0.25)" : "1px solid rgba(34,197,94,0.2)",
            }}
          >
            {t.isFraud ? (
              <RiAlertFill
                className="text-red-400 text-base"
                style={{ filter: "drop-shadow(0 0 5px rgba(244,63,94,0.7))" }}
              />
            ) : (
              <RiShieldCheckFill
                className="text-green-400 text-base"
                style={{ filter: "drop-shadow(0 0 5px rgba(34,197,94,0.7))" }}
              />
            )}
          </div>

          <div>
            <p className="text-sm font-black text-white">
              ₹{Number(t.amount)?.toLocaleString("en-IN")}
            </p>
            {t.createdAt && (
              <p className="text-[10px] text-gray-600 flex items-center gap-1 mt-0.5">
                <RiTimeLine />
                {new Date(t.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
                })}
              </p>
            )}
          </div>
        </div>

        {/* Right side: risk + badge */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Risk score bar */}
          <div className="hidden sm:flex flex-col items-end gap-1">
            <span className="text-[10px] text-gray-600 uppercase tracking-wider">Risk</span>
            <div className="flex items-center gap-2">
              <div
                className="w-20 h-1.5 rounded-full overflow-hidden"
                style={{ background: "rgba(255,255,255,0.07)" }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.min(t.riskScore ?? 0, 100)}%`,
                    background:
                      (t.riskScore ?? 0) >= 75 ? "#f43f5e"
                      : (t.riskScore ?? 0) >= 50 ? "#f97316"
                      : (t.riskScore ?? 0) >= 25 ? "#facc15"
                      : "#22c55e",
                  }}
                />
              </div>
              <span className="text-xs text-gray-400 font-semibold w-8 text-right">
                {t.riskScore?.toFixed ? t.riskScore.toFixed(0) : t.riskScore}
              </span>
            </div>
          </div>

          <RiskBadge score={t.riskScore} size="sm" />
        </div>
      </div>
    </div>
  );
}