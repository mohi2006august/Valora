"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

const POOL_INVOICES = [
  { id: "#4821", company: "Acme Corp", sector: "Manufacturing", amount: 48000, risk: 22, yield: 7.2, funded: 82, due: "Aug 14", currency: "USDC" },
  { id: "#4820", company: "TechFlow Ltd", sector: "Technology", amount: 120000, risk: 41, yield: 9.1, funded: 45, due: "Sep 02", currency: "USDC" },
  { id: "#4817", company: "SkyLogistics", sector: "Logistics", amount: 22000, risk: 29, yield: 7.8, funded: 95, due: "Aug 05", currency: "USDT" },
  { id: "#4815", company: "GreenBridge", sector: "AgriTech", amount: 65000, risk: 15, yield: 6.1, funded: 60, due: "Sep 18", currency: "DAI" },
  { id: "#4814", company: "OceanFreight", sector: "Shipping", amount: 88000, risk: 35, yield: 8.5, funded: 30, due: "Oct 01", currency: "USDC" },
];

export default function InvestorPool() {
  const [investAmount, setInvestAmount] = useState<Record<string, string>>({});
  const [invested, setInvested] = useState<Record<string, boolean>>({});

  const handleInvest = (id: string) => {
    if (!investAmount[id] || Number(investAmount[id]) <= 0) {
      toast.error("Enter a valid amount"); return;
    }
    toast.loading("Sending USDC to smart contract...", { id: "inv" });
    setTimeout(() => {
      toast.success(`Invested $${investAmount[id]} USDC! 🎉`, { id: "inv" });
      setInvested(prev => ({ ...prev, [id]: true }));
    }, 2000);
  };

  return (
    <div style={{ paddingTop: "64px", maxWidth: "1200px", margin: "0 auto", padding: "90px 24px 80px" }}>
      <div style={{ marginBottom: "36px" }}>
        <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "28px", fontWeight: 800, color: "#f1f5f9", marginBottom: "8px" }}>DeFi Investment Pool</h1>
        <p style={{ color: "#64748b", fontSize: "14px" }}>Fund verified invoices with stablecoins. Earn yield when buyers repay.</p>
      </div>

      {/* Pool Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px", marginBottom: "32px" }}>
        {[
          { label: "Total Pool TVL", value: "$8.7M", color: "#3b82f6" },
          { label: "Avg APY", value: "8.4%", color: "#10b981" },
          { label: "Active Investors", value: "2,841", color: "#8b5cf6" },
          { label: "Avg Due Period", value: "52 days", color: "#f59e0b" },
        ].map((s, i) => (
          <div key={i} className="glass-card" style={{ padding: "20px" }}>
            <div style={{ fontSize: "22px", fontWeight: 800, color: s.color, fontFamily: "'Space Grotesk',sans-serif" }}>{s.value}</div>
            <div style={{ fontSize: "12px", color: "#64748b", marginTop: "4px" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Invoice Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "20px" }}>
        {POOL_INVOICES.map((inv, i) => {
          const isInvested = invested[inv.id];
          const riskColor = inv.risk < 35 ? "#10b981" : inv.risk < 60 ? "#f59e0b" : "#f43f5e";
          return (
            <motion.div key={inv.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="glass-card" style={{ padding: "24px", overflow: "hidden" }}>
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "12px", color: "#3b82f6", marginBottom: "4px" }}>NFT {inv.id}</div>
                  <div style={{ fontSize: "16px", fontWeight: 700, color: "#f1f5f9" }}>{inv.company}</div>
                  <div style={{ fontSize: "12px", color: "#64748b" }}>{inv.sector}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "20px", fontWeight: 800, color: "#f1f5f9", fontFamily: "'Space Grotesk',sans-serif" }}>
                    ${(inv.amount / 1000).toFixed(0)}K
                  </div>
                  <div style={{ fontSize: "11px", color: "#64748b" }}>{inv.currency}</div>
                </div>
              </div>

              {/* Metrics Row */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", marginBottom: "16px" }}>
                {[
                  { label: "Yield", value: `${inv.yield}%`, color: "#10b981" },
                  { label: "Risk", value: `${inv.risk}/100`, color: riskColor },
                  { label: "Due", value: inv.due, color: "#94a3b8" },
                ].map((m, j) => (
                  <div key={j} style={{ background: "rgba(255,255,255,0.03)", borderRadius: "8px", padding: "10px", textAlign: "center" }}>
                    <div style={{ fontSize: "15px", fontWeight: 700, color: m.color }}>{m.value}</div>
                    <div style={{ fontSize: "10px", color: "#475569", marginTop: "2px" }}>{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Funding Progress */}
              <div style={{ marginBottom: "18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span style={{ fontSize: "11px", color: "#64748b" }}>Funding Progress</span>
                  <span style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 600 }}>{inv.funded}%</span>
                </div>
                <div className="progress-bar">
                  <motion.div className="progress-fill" initial={{ width: 0 }} animate={{ width: `${inv.funded}%` }} transition={{ delay: 0.3, duration: 0.8 }}
                    style={{ background: inv.funded >= 90 ? "#10b981" : "linear-gradient(90deg,#3b82f6,#8b5cf6)" }} />
                </div>
              </div>

              {/* Invest Input */}
              {!isInvested ? (
                <div style={{ display: "flex", gap: "10px" }}>
                  <input
                    className="form-input"
                    placeholder={`Amount in ${inv.currency}`}
                    type="number"
                    value={investAmount[inv.id] || ""}
                    onChange={(e) => setInvestAmount(prev => ({ ...prev, [inv.id]: e.target.value }))}
                    style={{ flex: 1 }}
                  />
                  <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    className="btn-primary" style={{ whiteSpace: "nowrap", padding: "12px 18px" }}
                    onClick={() => handleInvest(inv.id)}>
                    Fund →
                  </motion.button>
                </div>
              ) : (
                <div style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: "10px", padding: "12px", textAlign: "center" }}>
                  <span style={{ color: "#34d399", fontSize: "13px", fontWeight: 600 }}>✓ Invested ${investAmount[inv.id]} {inv.currency}</span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Chainlink Oracle Notice */}
      <div className="glass-card" style={{ padding: "20px 24px", marginTop: "32px", display: "flex", gap: "16px", alignItems: "center" }}>
        <div style={{ fontSize: "28px" }}>🔗</div>
        <div>
          <div style={{ fontSize: "14px", fontWeight: 600, color: "#e2e8f0", marginBottom: "4px" }}>Chainlink Price Oracle</div>
          <div style={{ fontSize: "12px", color: "#64748b" }}>All stablecoin conversions and due-date triggers are handled by Chainlink oracles. Smart contracts auto-distribute principal + yield upon repayment.</div>
        </div>
        <div className="badge badge-blue" style={{ marginLeft: "auto", whiteSpace: "nowrap" }}>Live Feed</div>
      </div>
    </div>
  );
}
