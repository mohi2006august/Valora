"use client";
import { motion } from "framer-motion";

const NFTS = [
  { id: 4821, company: "Acme Corp", amount: "$48,000", risk: 22, yield: "7.2%", status: "Funded", sector: "Manufacturing", minted: "May 10, 2025", polygon: "0x4Ca2...9eF1", ipfs: "Qm3kX...7pNr" },
  { id: 4820, company: "TechFlow Ltd", amount: "$120,000", risk: 41, yield: "9.1%", status: "Listed", sector: "Technology", minted: "May 09, 2025", polygon: "0x91bA...3dC2", ipfs: "QmWvZ...2hKp" },
  { id: 4819, company: "GreenBridge", amount: "$31,500", risk: 18, yield: "6.5%", status: "Repaid", sector: "AgriTech", minted: "May 07, 2025", polygon: "0x77cD...5aB8", ipfs: "QmTpL...9xNq" },
  { id: 4818, company: "Nova Exports", amount: "$75,200", risk: 63, yield: "11.8%", status: "Flagged", sector: "Export", minted: "May 06, 2025", polygon: "0xA3f9...1eE4", ipfs: "QmRkM...4jYb" },
  { id: 4817, company: "SkyLogistics", amount: "$22,000", risk: 29, yield: "7.8%", status: "Funded", sector: "Logistics", minted: "May 05, 2025", polygon: "0xB2aC...8dF7", ipfs: "QmSmN...6wZc" },
  { id: 4815, company: "OceanFreight", amount: "$88,000", risk: 35, yield: "8.5%", status: "Listed", sector: "Shipping", minted: "May 03, 2025", polygon: "0xC1eD...2gH6", ipfs: "QmUqO...3kXd" },
];

const STATUS_COLOR: Record<string, string> = {
  Funded: "#10b981", Listed: "#3b82f6", Repaid: "#8b5cf6", Flagged: "#f43f5e",
};

const SECTOR_ICONS: Record<string, string> = {
  Manufacturing: "🏭", Technology: "💻", AgriTech: "🌱", Export: "📦", Logistics: "🚚", Shipping: "🚢",
};

export default function NFTMarketplace() {
  return (
    <div style={{ paddingTop: "64px", maxWidth: "1280px", margin: "0 auto", padding: "90px 24px 80px" }}>
      <div style={{ marginBottom: "36px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "28px", fontWeight: 800, color: "#f1f5f9", marginBottom: "8px" }}>NFT Invoice Marketplace</h1>
          <p style={{ color: "#64748b", fontSize: "14px" }}>Browse tokenized invoices minted as ERC-721 NFTs on Polygon.</p>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          {["All", "Listed", "Funded", "Repaid"].map(f => (
            <button key={f} className="btn-secondary" style={{ padding: "7px 14px", fontSize: "12px" }}>{f}</button>
          ))}
        </div>
      </div>

      {/* NFT Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
        {NFTS.map((nft, i) => {
          const riskColor = nft.risk < 35 ? "#10b981" : nft.risk < 60 ? "#f59e0b" : "#f43f5e";
          const statusColor = STATUS_COLOR[nft.status];
          return (
            <motion.div key={nft.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              whileHover={{ y: -4, boxShadow: "0 20px 50px rgba(59,130,246,0.1)" }}
              style={{
                background: "rgba(10,22,40,0.7)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "18px",
                overflow: "hidden",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}>
              {/* NFT Art Header */}
              <div style={{
                height: "140px",
                background: `linear-gradient(135deg, rgba(59,130,246,0.15) 0%, rgba(139,92,246,0.15) 100%)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
              }}>
                {/* Decorative hex pattern */}
                <div style={{ position: "absolute", inset: 0, opacity: 0.06, fontSize: "80px", display: "flex", alignItems: "center", justifyContent: "center" }}>⬡</div>
                <div style={{ position: "relative", textAlign: "center" }}>
                  <div style={{ fontSize: "40px", marginBottom: "6px" }}>{SECTOR_ICONS[nft.sector] || "📄"}</div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "12px", color: "#8b5cf6", background: "rgba(139,92,246,0.15)", borderRadius: "6px", padding: "3px 10px" }}>
                    #{nft.id}
                  </div>
                </div>
                <div style={{ position: "absolute", top: "12px", right: "12px" }}>
                  <span style={{ background: `${statusColor}20`, border: `1px solid ${statusColor}40`, color: statusColor, borderRadius: "6px", padding: "3px 10px", fontSize: "11px", fontWeight: 600 }}>
                    {nft.status}
                  </span>
                </div>
                <div style={{ position: "absolute", top: "12px", left: "12px" }}>
                  <span style={{ background: "rgba(0,0,0,0.4)", color: "#94a3b8", borderRadius: "6px", padding: "3px 10px", fontSize: "10px" }}>
                    ⬡ Polygon
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: "20px" }}>
                <div style={{ marginBottom: "14px" }}>
                  <div style={{ fontSize: "16px", fontWeight: 700, color: "#f1f5f9", marginBottom: "3px" }}>{nft.company}</div>
                  <div style={{ fontSize: "12px", color: "#64748b" }}>{nft.sector} · {nft.minted}</div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginBottom: "16px" }}>
                  {[
                    { label: "Value", value: nft.amount, color: "#f1f5f9" },
                    { label: "Yield", value: nft.yield, color: "#10b981" },
                    { label: "Risk", value: `${nft.risk}/100`, color: riskColor },
                  ].map((m, j) => (
                    <div key={j} style={{ background: "rgba(255,255,255,0.03)", borderRadius: "8px", padding: "8px", textAlign: "center" }}>
                      <div style={{ fontSize: "13px", fontWeight: 700, color: m.color }}>{m.value}</div>
                      <div style={{ fontSize: "10px", color: "#475569" }}>{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Chain Info */}
                <div style={{ fontSize: "11px", color: "#475569", marginBottom: "14px" }}>
                  <div style={{ display: "flex", gap: "6px", marginBottom: "4px" }}>
                    <span style={{ color: "#64748b" }}>Polygon:</span>
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", color: "#8b5cf6" }}>{nft.polygon}</span>
                  </div>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <span style={{ color: "#64748b" }}>IPFS:</span>
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", color: "#06b6d4" }}>{nft.ipfs}</span>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "8px" }}>
                  <button className="btn-secondary" style={{ flex: 1, fontSize: "12px", padding: "9px" }}>View on Chain</button>
                  {nft.status === "Listed" && (
                    <button className="btn-primary" style={{ flex: 1, fontSize: "12px", padding: "9px" }}>Fund Now</button>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
