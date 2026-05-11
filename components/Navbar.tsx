"use client";
import { motion } from "framer-motion";
import { AppView } from "@/app/page";

const NAV_LINKS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "upload", label: "Submit Invoice" },
  { id: "pipeline", label: "Pipeline" },
  { id: "marketplace", label: "NFT Market" },
  { id: "investors", label: "Invest" },
] as const;

export default function Navbar({
  currentView,
  setView,
}: {
  currentView: AppView;
  setView: (v: AppView) => void;
}) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 24px",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(5, 9, 19, 0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      {/* Logo */}
      <button
        onClick={() => setView("home")}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          background: "none",
          border: "none",
          cursor: "pointer",
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: "10px",
            background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "16px",
          }}
        >
          ⬡
        </div>
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "18px",
            color: "#e2e8f0",
          }}
        >
          Val<span style={{ color: "#3b82f6" }}>ora</span>
        </span>
      </button>

      {/* Nav Links */}
      <div style={{ display: "flex", gap: "4px" }}>
        {NAV_LINKS.map((link) => {
          const active = currentView === link.id;
          return (
            <motion.button
              key={link.id}
              onClick={() => setView(link.id as AppView)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: "7px 14px",
                borderRadius: "8px",
                border: active ? "1px solid rgba(59,130,246,0.3)" : "1px solid transparent",
                background: active ? "rgba(59,130,246,0.12)" : "transparent",
                color: active ? "#60a5fa" : "#64748b",
                fontSize: "13px",
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.2s",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {link.label}
            </motion.button>
          );
        })}
      </div>

      {/* Wallet Connect */}
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        style={{
          padding: "8px 18px",
          borderRadius: "10px",
          background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
          border: "none",
          color: "white",
          fontSize: "13px",
          fontWeight: 600,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span>🦊</span> Connect Wallet
      </motion.button>
    </nav>
  );
}
