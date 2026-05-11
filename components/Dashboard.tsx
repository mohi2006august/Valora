"use client";
import { motion } from "framer-motion";
import { AppView } from "@/app/page";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

const INVOICES = [
  { id: "#4821", company: "Acme Corp", amount: "$48,000", risk: 22, status: "Funded", nft: "#4821", yield: "7.2%", due: "2025-08-14" },
  { id: "#4820", company: "TechFlow Ltd", amount: "$120,000", risk: 41, status: "Minted", nft: "#4820", yield: "9.1%", due: "2025-09-02" },
  { id: "#4819", company: "GreenBridge", amount: "$31,500", risk: 18, status: "Repaid", nft: "#4819", yield: "6.5%", due: "2025-07-30" },
  { id: "#4818", company: "Nova Exports", amount: "$75,200", risk: 63, status: "Flagged", nft: "#4818", yield: "11.8%", due: "2025-08-28" },
  { id: "#4817", company: "SkyLogistics", amount: "$22,000", risk: 29, status: "Funded", nft: "#4817", yield: "7.8%", due: "2025-08-05" },
];

const AREA_DATA = Array.from({ length: 14 }, (_, i) => ({
  day: `May ${i + 1}`,
  funded: Math.floor(Math.random() * 300 + 200),
  repaid: Math.floor(Math.random() * 200 + 100),
}));

function RiskBadge({ score }: { score: number }) {
  const color = score < 35 ? "#10b981" : score < 60 ? "#f59e0b" : "#f43f5e";
  const label = score < 35 ? "Low" : score < 60 ? "Medium" : "High";
  return (
    <span style={{ background: `${color}18`, border: `1px solid ${color}40`, color, borderRadius: "6px", padding: "2px 8px", fontSize: "11px", fontWeight: 600 }}>
      {score} · {label}
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = { Funded: "badge-green", Minted: "badge-blue", Repaid: "badge-purple", Flagged: "badge-red" };
  return <span className={`badge ${map[status] || "badge-blue"}`}>{status}</span>;
}

export default function Dashboard({ setView }: { setView: (v: AppView) => void }) {
  return (
    <div style={{ paddingTop: "64px", maxWidth: "1280px", margin: "0 auto", padding: "90px 24px 80px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "32px", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "28px", fontWeight: 800, color: "#f1f5f9", marginBottom: "6px" }}>SME Dashboard</h1>
          <p style={{ color: "#64748b", fontSize: "14px" }}>Manage your invoice tokens and track funding status.</p>
        </div>
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn-primary" onClick={() => setView("upload")}>
          + Submit New Invoice
        </motion.button>
      </div>

      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "32px" }}>
        {[
          { label: "Total Submitted", value: "23", sub: "Invoices", icon: "📄", color: "#3b82f6" },
          { label: "Total Funded", value: "$296K", sub: "Stablecoins", icon: "💵", color: "#10b981" },
          { label: "Avg Risk Score", value: "34.6", sub: "Low Risk", icon: "🤖", color: "#8b5cf6" },
          { label: "Pending Repayment", value: "4", sub: "Invoices", icon: "⏳", color: "#f59e0b" },
          { label: "NFTs Minted", value: "21", sub: "On Polygon", icon: "⬡", color: "#06b6d4" },
        ].map((card, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="glass-card" style={{ padding: "22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: "11px", color: "#475569", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "8px" }}>{card.label}</div>
                <div style={{ fontSize: "28px", fontWeight: 800, color: card.color, fontFamily: "'Space Grotesk',sans-serif" }}>{card.value}</div>
                <div style={{ fontSize: "12px", color: "#64748b", marginTop: "4px" }}>{card.sub}</div>
              </div>
              <div style={{ fontSize: "24px", opacity: 0.8 }}>{card.icon}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Chart */}
      <div className="glass-card" style={{ padding: "24px", marginBottom: "28px" }}>
        <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "16px", fontWeight: 600, color: "#e2e8f0", marginBottom: "20px" }}>Invoice Activity — Last 14 Days (K USD)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={AREA_DATA}>
            <defs>
              <linearGradient id="fundedGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="repaidGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#475569" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#475569" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "#0a1628", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", fontSize: "12px" }} />
            <Area type="monotone" dataKey="funded" stroke="#3b82f6" fill="url(#fundedGrad)" strokeWidth={2} />
            <Area type="monotone" dataKey="repaid" stroke="#10b981" fill="url(#repaidGrad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Invoice Table */}
      <div className="glass-card" style={{ padding: "0", overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "16px", fontWeight: 600, color: "#e2e8f0" }}>Recent Invoices</h3>
          <span className="badge badge-blue">{INVOICES.length} records</span>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Invoice ID</th><th>Company</th><th>Amount</th><th>Risk Score</th>
                <th>Yield</th><th>Due Date</th><th>Status</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {INVOICES.map((inv, i) => (
                <motion.tr key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06 }}>
                  <td><span style={{ fontFamily: "'JetBrains Mono',monospace", color: "#60a5fa" }}>{inv.id}</span></td>
                  <td style={{ color: "#e2e8f0", fontWeight: 500 }}>{inv.company}</td>
                  <td style={{ fontWeight: 600, color: "#f1f5f9" }}>{inv.amount}</td>
                  <td><RiskBadge score={inv.risk} /></td>
                  <td style={{ color: "#34d399", fontWeight: 600 }}>{inv.yield}</td>
                  <td>{inv.due}</td>
                  <td><StatusBadge status={inv.status} /></td>
                  <td>
                    <button className="btn-secondary" style={{ padding: "5px 12px", fontSize: "12px" }} onClick={() => setView("marketplace")}>
                      View NFT
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
