"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const PIPELINE_STAGES = [
  {
    num: "01", icon: "📄", title: "Invoice & KYC Upload",
    desc: "SME submits invoice PDF/image + identity documents via web app. Files are encrypted and stored on IPFS.",
    tech: ["Next.js", "react-dropzone", "IPFS"],
    status: "done", color: "#10b981",
    details: ["PDF/image parsing", "AES-256 encryption", "IPFS pinning", "IPFS CID stored on-chain"],
  },
  {
    num: "02", icon: "🔍", title: "Verification Pipeline",
    desc: "OCR extracts structured data from invoices. Validation checks run against schema. ML fraud detection flags anomalies.",
    tech: ["Python", "Tesseract OCR", "NestJS"],
    status: "done", color: "#10b981",
    details: ["OCR text extraction", "Schema validation", "Regex field checks", "Anomaly scoring"],
  },
  {
    num: "03", icon: "🤖", title: "AI Risk Scoring",
    desc: "XGBoost ML model trained on historical invoice data predicts default probability. Score 0-100 assigned.",
    tech: ["Scikit-learn", "XGBoost", "FastAPI"],
    status: "active", color: "#3b82f6",
    details: ["Credit history features", "Buyer reputation score", "Sector risk weights", "Default probability"],
  },
  {
    num: "04", icon: "⬡", title: "Invoice Minted as NFT",
    desc: "Verified invoice tokenized as ERC-721 NFT on Polygon. Immutable on-chain record created with IPFS metadata.",
    tech: ["Solidity", "Polygon", "ERC-721"],
    status: "active", color: "#3b82f6",
    details: ["ERC-721 mint tx", "IPFS metadata URI", "Risk score embedded", "Chainlink price feed"],
  },
  {
    num: "05", icon: "💰", title: "Investors Fund via DeFi Pool",
    desc: "Global investors deposit USDC/USDT/DAI at a discount rate. Smart contract holds funds in escrow.",
    tech: ["Solidity", "USDC", "DeFi"],
    status: "pending", color: "#8b5cf6",
    details: ["Smart contract escrow", "Discount pricing", "Investor pool share", "Auto-distribute logic"],
  },
  {
    num: "06", icon: "⚡", title: "SME Receives Instant Cash",
    desc: "After 100% funding, stablecoins are immediately released to the SME's wallet address.",
    tech: ["Polygon", "USDC Transfer", "Chainlink"],
    status: "pending", color: "#8b5cf6",
    details: ["Instant settlement", "Gas-optimized tx", "SME wallet verify", "Oracle price check"],
  },
  {
    num: "07", icon: "📅", title: "Buyer Pays on Due Date",
    desc: "Buyer pays the full invoice amount (30-90 days later) directly to the smart contract address.",
    tech: ["Smart Contract", "Chainlink Automation"],
    status: "pending", color: "#475569",
    details: ["Due date trigger", "Chainlink Keeper", "Payment verification", "Auto-repayment logic"],
  },
  {
    num: "08", icon: "🏦", title: "Smart Contract Distributes",
    desc: "Principal + yield automatically split between investors. Platform fee deducted. SME receives any remainder.",
    tech: ["Solidity", "Polygon", "ERC-20"],
    status: "pending", color: "#475569",
    details: ["Proportional split", "Yield calculation", "Platform 0.5% fee", "Atomic distribution"],
  },
];

export default function PipelineView() {
  const [active, setActive] = useState<number | null>(null);
  const [animIdx, setAnimIdx] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setAnimIdx(p => (p + 1) % PIPELINE_STAGES.length), 2000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div style={{ paddingTop: "64px", maxWidth: "1100px", margin: "0 auto", padding: "90px 24px 80px" }}>
      <div style={{ marginBottom: "40px" }}>
        <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "28px", fontWeight: 800, color: "#f1f5f9", marginBottom: "8px" }}>
          Verification & Processing Pipeline
        </h1>
        <p style={{ color: "#64748b", fontSize: "14px" }}>End-to-end flow from invoice submission to investor yield distribution.</p>
      </div>

      {/* Legend */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "32px", flexWrap: "wrap" }}>
        {[{ label: "Completed", color: "#10b981" }, { label: "In Progress", color: "#3b82f6" }, { label: "Scheduled", color: "#8b5cf6" }, { label: "Pending", color: "#475569" }].map(l => (
          <div key={l.label} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: l.color }} />
            <span style={{ fontSize: "12px", color: "#64748b" }}>{l.label}</span>
          </div>
        ))}
      </div>

      {/* Pipeline Steps */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
        {PIPELINE_STAGES.map((stage, i) => {
          const isExpanded = active === i;
          const isAnimating = animIdx === i;
          return (
            <div key={i}>
              <motion.div
                onClick={() => setActive(isExpanded ? null : i)}
                whileHover={{ x: 3 }}
                style={{
                  display: "flex",
                  gap: "20px",
                  padding: "20px 24px",
                  background: isExpanded ? "rgba(59,130,246,0.06)" : isAnimating ? "rgba(255,255,255,0.02)" : "transparent",
                  border: `1px solid ${isExpanded ? "rgba(59,130,246,0.2)" : "rgba(255,255,255,0.04)"}`,
                  borderRadius: "14px",
                  cursor: "pointer",
                  transition: "all 0.3s",
                  marginBottom: "6px",
                }}
              >
                {/* Left: status dot + line */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: "24px" }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: "50%",
                    background: `${stage.color}25`,
                    border: `2px solid ${stage.color}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: isAnimating ? `0 0 12px ${stage.color}60` : "none",
                    transition: "box-shadow 0.4s",
                    flexShrink: 0,
                  }}>
                    {stage.status === "done" ? (
                      <span style={{ fontSize: "11px", color: stage.color, fontWeight: 700 }}>✓</span>
                    ) : (
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: stage.color }} />
                    )}
                  </div>
                  {i < PIPELINE_STAGES.length - 1 && (
                    <div style={{ width: 2, flex: 1, minHeight: "20px", background: `linear-gradient(to bottom, ${stage.color}40, ${PIPELINE_STAGES[i+1].color}20)`, marginTop: "4px" }} />
                  )}
                </div>

                {/* Content */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                    <span style={{ fontSize: "20px" }}>{stage.icon}</span>
                    <div>
                      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "10px", color: stage.color, marginRight: "8px" }}>STEP {stage.num}</span>
                      <span style={{ fontSize: "15px", fontWeight: 600, color: "#f1f5f9" }}>{stage.title}</span>
                    </div>
                    <div style={{ marginLeft: "auto", display: "flex", gap: "6px", flexWrap: "wrap" }}>
                      {stage.tech.map(t => (
                        <span key={t} style={{ fontSize: "10px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "5px", padding: "2px 7px", color: "#64748b" }}>{t}</span>
                      ))}
                    </div>
                    <span style={{ color: "#475569", fontSize: "16px", marginLeft: "8px" }}>{isExpanded ? "▲" : "▼"}</span>
                  </div>

                  {!isExpanded && (
                    <p style={{ fontSize: "13px", color: "#64748b", marginTop: "6px", lineHeight: 1.6 }}>{stage.desc}</p>
                  )}

                  {/* Expanded Detail */}
                  {isExpanded && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ duration: 0.3 }}>
                      <p style={{ fontSize: "13px", color: "#94a3b8", marginTop: "10px", marginBottom: "16px", lineHeight: 1.7 }}>{stage.desc}</p>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "10px" }}>
                        {stage.details.map((d, j) => (
                          <div key={j} style={{ display: "flex", alignItems: "center", gap: "8px", background: "rgba(255,255,255,0.03)", borderRadius: "8px", padding: "10px 12px" }}>
                            <div style={{ width: 6, height: 6, borderRadius: "50%", background: stage.color, flexShrink: 0 }} />
                            <span style={{ fontSize: "12px", color: "#94a3b8" }}>{d}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Architecture Note */}
      <div className="glass-card" style={{ padding: "24px", marginTop: "32px" }}>
        <h3 style={{ fontSize: "15px", fontWeight: 600, color: "#e2e8f0", marginBottom: "16px" }}>🏗️ Architecture Overview</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
          {[
            { layer: "Frontend", stack: "Next.js + React", color: "#3b82f6" },
            { layer: "Backend API", stack: "Node.js / NestJS", color: "#10b981" },
            { layer: "AI Engine", stack: "Python / XGBoost", color: "#f59e0b" },
            { layer: "Blockchain", stack: "Polygon / Solidity", color: "#8b5cf6" },
            { layer: "Storage", stack: "PostgreSQL + IPFS", color: "#06b6d4" },
            { layer: "Oracle", stack: "Chainlink", color: "#3b82f6" },
          ].map((l, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.03)", borderRadius: "10px", padding: "14px", borderLeft: `3px solid ${l.color}` }}>
              <div style={{ fontSize: "11px", color: "#475569", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.06em" }}>{l.layer}</div>
              <div style={{ fontSize: "13px", fontWeight: 600, color: l.color }}>{l.stack}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
