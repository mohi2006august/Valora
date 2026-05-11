"use client";
import { motion, useAnimationFrame } from "framer-motion";
import { useRef, useEffect, useCallback } from "react";
import { AppView } from "@/app/page";

/* ─── Canvas particle field ─── */
interface Particle {
  x: number; y: number; vx: number; vy: number;
  r: number; alpha: number; color: string;
}

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const raf = useRef<number>(0);

  const COLORS = ["#3b82f6", "#8b5cf6", "#06b6d4", "#10b981"];

  const init = useCallback((w: number, h: number) => {
    particles.current = Array.from({ length: 80 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 0.4,
      alpha: Math.random() * 0.5 + 0.15,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      init(canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);

      const ps = particles.current;

      // Draw connecting lines between nearby particles
      for (let i = 0; i < ps.length; i++) {
        for (let j = i + 1; j < ps.length; j++) {
          const dx = ps[i].x - ps[j].x;
          const dy = ps[i].y - ps[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(99,102,241,${0.12 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(ps[i].x, ps[i].y);
            ctx.lineTo(ps[j].x, ps[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      ps.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.round(p.alpha * 255).toString(16).padStart(2, "0");
        ctx.fill();
      });

      raf.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", resize);
    };
  }, [init]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

/* ─── Floating hex blobs ─── */
const BLOBS = [
  { size: 420, x: "10%", y: "15%", color: "rgba(59,130,246,0.08)", dur: 9 },
  { size: 320, x: "75%", y: "10%", color: "rgba(139,92,246,0.07)", dur: 12 },
  { size: 260, x: "55%", y: "65%", color: "rgba(6,182,212,0.06)", dur: 8 },
  { size: 200, x: "20%", y: "70%", color: "rgba(16,185,129,0.06)", dur: 11 },
];

function FloatingBlobs() {
  return (
    <>
      {BLOBS.map((b, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -28, 0, 18, 0],
            x: [0, 12, -8, 0],
            scale: [1, 1.06, 0.96, 1],
          }}
          transition={{ duration: b.dur, repeat: Infinity, ease: "easeInOut", delay: i * 1.8 }}
          style={{
            position: "absolute",
            left: b.x,
            top: b.y,
            width: b.size,
            height: b.size,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${b.color} 0%, transparent 70%)`,
            filter: "blur(40px)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
      ))}
    </>
  );
}

/* ─── Animated grid lines ─── */
function GridLines() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        backgroundImage: `
          linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
        maskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 100%)",
      }}
    />
  );
}

/* ─── Orbiting ring ─── */
function OrbitRing() {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", zIndex: 0 }}>
      {[340, 500, 680].map((size, i) => (
        <motion.div
          key={i}
          animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
          transition={{ duration: 30 + i * 12, repeat: Infinity, ease: "linear" }}
          style={{
            position: "absolute",
            width: size,
            height: size,
            borderRadius: "50%",
            border: `1px solid rgba(99,102,241,${0.06 - i * 0.015})`,
          }}
        >
          {/* Orbiting dot */}
          <div style={{
            position: "absolute",
            top: -3,
            left: "50%",
            transform: "translateX(-50%)",
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: i === 0 ? "#3b82f6" : i === 1 ? "#8b5cf6" : "#10b981",
            boxShadow: `0 0 10px 2px ${i === 0 ? "#3b82f6" : i === 1 ? "#8b5cf6" : "#10b981"}`,
          }} />
        </motion.div>
      ))}
    </div>
  );
}

/* ─── Stats ─── */
const STATS = [
  { label: "Total Invoices Tokenized", value: "$48.2M", delta: "+12.4%", color: "#3b82f6" },
  { label: "Active DeFi Pool", value: "$8.7M", delta: "+5.2%", color: "#10b981" },
  { label: "Avg Risk Score", value: "34/100", delta: "Low Risk", color: "#8b5cf6" },
  { label: "Investors Worldwide", value: "2,841", delta: "+89 this week", color: "#f59e0b" },
];

const STEPS = [
  { num: "01", icon: "📄", title: "Upload Invoice & KYC", desc: "PDF/image + identity documents submitted via web app" },
  { num: "02", icon: "🔍", title: "Verification Pipeline", desc: "OCR extracts data, validation checks run, fraud detection flags anomalies" },
  { num: "03", icon: "🤖", title: "AI Risk Scoring", desc: "ML model predicts default probability and assigns a risk score 0–100" },
  { num: "04", icon: "⬡", title: "Invoice Minted as NFT", desc: "Verified invoice tokenized on Polygon — immutable record created" },
  { num: "05", icon: "💰", title: "Investors Fund via DeFi", desc: "Global investors deposit stablecoins and fund the invoice at a discount" },
  { num: "06", icon: "⚡", title: "SME Receives Instant Cash", desc: "Stablecoins released to SME wallet immediately after funding is complete" },
  { num: "07", icon: "📅", title: "Buyer Pays on Due Date", desc: "Buyer pays invoice amount (30-90 days later) directly to the smart contract" },
  { num: "08", icon: "🏦", title: "Smart Contract Distributes", desc: "Principal + yield automatically split between investors. SME receives remainder" },
];

export default function HeroSection({ setView }: { setView: (v: AppView) => void }) {
  return (
    <div style={{ paddingTop: "64px" }}>
      {/* ═══ HERO ═══ */}
      <section
        style={{
          position: "relative",
          padding: "90px 24px 80px",
          maxWidth: "1200px",
          margin: "0 auto",
          textAlign: "center",
          overflow: "visible",
          minHeight: "640px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* ── Animated background layers ── */}
        <div style={{ position: "fixed", inset: 0, zIndex: -1, overflow: "hidden", pointerEvents: "none" }}>
          <FloatingBlobs />
          <GridLines />
          <OrbitRing />
          <ParticleCanvas />
        </div>

        {/* ── Hero content ── */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          style={{ position: "relative", zIndex: 1 }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <span
              className="badge badge-blue"
              style={{ display: "inline-flex", marginBottom: "24px", padding: "6px 16px", fontSize: "12px" }}
            >
              <span>⬡</span>&nbsp;Powered by Polygon + Chainlink
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.7 }}
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(38px, 6.5vw, 78px)",
              fontWeight: 800,
              lineHeight: 1.06,
              marginBottom: "26px",
              color: "#f1f5f9",
              letterSpacing: "-0.02em",
            }}
          >
            AI Invoice{" "}
            <span className="gradient-text">Tokenization</span>
            <br />
            <span style={{ color: "#94a3b8", fontWeight: 600, fontSize: "0.75em" }}>
              for the DeFi Era
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{
              fontSize: "17px",
              color: "#64748b",
              maxWidth: "580px",
              margin: "0 auto 44px",
              lineHeight: 1.75,
            }}
          >
            Tokenize verified invoices as NFTs on Polygon. Get instant liquidity
            through global DeFi pools. AI-powered risk scoring protects every participant.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.6 }}
            style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setView("upload")}
              className="btn-primary"
              style={{ fontSize: "15px", padding: "14px 34px", borderRadius: "12px" }}
            >
              Submit Invoice →
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setView("dashboard")}
              className="btn-secondary"
              style={{ fontSize: "15px", padding: "14px 34px", borderRadius: "12px" }}
            >
              View Dashboard
            </motion.button>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ marginTop: "48px", color: "#334155", fontSize: "22px" }}
          >
            ↓
          </motion.div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
            width: "100%",
            marginTop: "20px",
            position: "relative",
            zIndex: 1,
          }}
        >
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4, boxShadow: `0 16px 40px ${s.color}20` }}
              className="glass-card"
              style={{ padding: "22px", textAlign: "left", transition: "box-shadow 0.3s" }}
            >
              <div
                style={{
                  fontSize: "26px",
                  fontWeight: 800,
                  color: s.color,
                  fontFamily: "'Space Grotesk',sans-serif",
                  marginBottom: "4px",
                }}
              >
                {s.value}
              </div>
              <div style={{ fontSize: "12px", color: "#475569", marginBottom: "8px" }}>{s.label}</div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#10b981",
                  background: "rgba(16,185,129,0.1)",
                  borderRadius: "6px",
                  padding: "2px 8px",
                  display: "inline-block",
                  fontWeight: 600,
                }}
              >
                {s.delta}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section style={{ padding: "40px 24px 80px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <h2
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: "32px",
              fontWeight: 700,
              color: "#f1f5f9",
              marginBottom: "10px",
            }}
          >
            How <span className="gradient-text">Valora</span> Works
          </h2>
          <p style={{ color: "#64748b", fontSize: "15px" }}>Eight steps from invoice to investor yield</p>
        </div>
        <div
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}
        >
          {STEPS.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="glass-card"
              style={{ padding: "22px" }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                <div
                  style={{
                    minWidth: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))",
                    border: "1px solid rgba(99,102,241,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "20px",
                  }}
                >
                  {step.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#3b82f6",
                      fontWeight: 600,
                      marginBottom: "4px",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    STEP {step.num}
                  </div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "#e2e8f0", marginBottom: "6px" }}>
                    {step.title}
                  </div>
                  <div style={{ fontSize: "12px", color: "#64748b", lineHeight: 1.6 }}>{step.desc}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ TECH STACK ═══ */}
      <section style={{ padding: "0 24px 100px", maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
        <h3
          style={{
            fontFamily: "'Space Grotesk',sans-serif",
            fontSize: "14px",
            fontWeight: 600,
            color: "#334155",
            marginBottom: "24px",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          Built With
        </h3>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
          {[
            { label: "Next.js / React", icon: "⚛️", color: "#3b82f6" },
            { label: "Node.js / NestJS", icon: "🟢", color: "#10b981" },
            { label: "Python / XGBoost", icon: "🐍", color: "#f59e0b" },
            { label: "Polygon / Solidity", icon: "⬡", color: "#8b5cf6" },
            { label: "PostgreSQL + IPFS", icon: "🗄️", color: "#06b6d4" },
            { label: "Chainlink Oracle", icon: "🔗", color: "#3b82f6" },
          ].map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.06, y: -2 }}
              className="glass"
              style={{ padding: "10px 18px", borderRadius: "10px", display: "flex", alignItems: "center", gap: "8px", cursor: "default" }}
            >
              <span>{t.icon}</span>
              <span style={{ fontSize: "13px", fontWeight: 500, color: t.color }}>{t.label}</span>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
