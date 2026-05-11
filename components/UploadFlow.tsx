"use client";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import { AppView } from "@/app/page";

type Step = "upload" | "kyc" | "verifying" | "scoring" | "minting" | "done";

const STEP_LABELS: Record<Step, string> = {
  upload: "Upload Invoice",
  kyc: "KYC Documents",
  verifying: "Verification",
  scoring: "AI Risk Score",
  minting: "Mint NFT",
  done: "Complete",
};

const STEPS: Step[] = ["upload", "kyc", "verifying", "scoring", "minting", "done"];

export default function UploadFlow({ setView }: { setView: (v: AppView) => void }) {
  const [step, setStep] = useState<Step>("upload");
  const [invoiceFile, setInvoiceFile] = useState<File | null>(null);
  const [kycFile, setKycFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [riskScore] = useState(28);
  const [form, setForm] = useState({ company: "", amount: "", buyer: "", dueDate: "", currency: "USDC" });
  const [nftId] = useState(() => Math.floor(Math.random() * 9000 + 1000));

  const onDropInvoice = useCallback((files: File[]) => {
    if (files[0]) { setInvoiceFile(files[0]); toast.success("Invoice uploaded ✓"); }
  }, []);

  const onDropKYC = useCallback((files: File[]) => {
    if (files[0]) { setKycFile(files[0]); toast.success("KYC document uploaded ✓"); }
  }, []);

  const { getRootProps: getInvProps, getInputProps: getInvInput, isDragActive: invDrag } = useDropzone({
    onDrop: onDropInvoice, accept: { "application/pdf": [], "image/*": [] }, maxFiles: 1,
  });
  const { getRootProps: getKycProps, getInputProps: getKycInput, isDragActive: kycDrag } = useDropzone({
    onDrop: onDropKYC, accept: { "application/pdf": [], "image/*": [] }, maxFiles: 1,
  });

  const runPipeline = () => {
    setStep("verifying");
    let p = 0;
    const iv = setInterval(() => {
      p += 5;
      setProgress(p);
      if (p >= 100) {
        clearInterval(iv);
        setTimeout(() => setStep("scoring"), 400);
        setTimeout(() => setStep("minting"), 2200);
        setTimeout(() => { setStep("done"); toast.success("NFT Minted on Polygon! 🎉"); }, 4200);
      }
    }, 80);
  };

  const stepIdx = STEPS.indexOf(step);

  return (
    <div style={{ paddingTop: "80px", maxWidth: "800px", margin: "0 auto", padding: "100px 24px 80px" }}>
      {/* Step Bar */}
      <div style={{ display: "flex", gap: "0", marginBottom: "48px", position: "relative" }}>
        {STEPS.filter(s => s !== "done").map((s, i) => {
          const done = stepIdx > i;
          const active = stepIdx === i;
          return (
            <div key={s} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", position: "relative" }}>
              {i < STEPS.length - 2 && (
                <div style={{ position: "absolute", top: "14px", left: "50%", right: "-50%", height: "2px", background: done ? "linear-gradient(90deg,#3b82f6,#10b981)" : "rgba(255,255,255,0.06)", zIndex: 0, transition: "background 0.5s" }} />
              )}
              <div style={{
                width: 28, height: 28, borderRadius: "50%", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 700, transition: "all 0.4s",
                background: done ? "#10b981" : active ? "#3b82f6" : "rgba(255,255,255,0.06)",
                border: `2px solid ${done ? "#10b981" : active ? "#3b82f6" : "rgba(255,255,255,0.1)"}`,
                boxShadow: active ? "0 0 16px rgba(59,130,246,0.5)" : "none",
                color: done || active ? "#fff" : "#475569",
              }}>
                {done ? "✓" : i + 1}
              </div>
              <span style={{ fontSize: "10px", color: active ? "#60a5fa" : done ? "#34d399" : "#475569", fontWeight: 500, textAlign: "center" }}>{STEP_LABELS[s]}</span>
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 1: Upload Invoice */}
        {step === "upload" && (
          <motion.div key="upload" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <div className="glass-card" style={{ padding: "32px" }}>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "22px", fontWeight: 700, color: "#f1f5f9", marginBottom: "8px" }}>Upload Invoice</h2>
              <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "28px" }}>Upload your invoice PDF or image and fill in the details below.</p>

              {/* Dropzone */}
              <div {...getInvProps()} style={{
                border: `2px dashed ${invDrag ? "#3b82f6" : invoiceFile ? "#10b981" : "rgba(255,255,255,0.1)"}`,
                borderRadius: "12px", padding: "40px", textAlign: "center", cursor: "pointer",
                background: invDrag ? "rgba(59,130,246,0.05)" : invoiceFile ? "rgba(16,185,129,0.05)" : "rgba(255,255,255,0.02)",
                transition: "all 0.3s", marginBottom: "24px",
              }}>
                <input {...getInvInput()} />
                <div style={{ fontSize: "32px", marginBottom: "10px" }}>{invoiceFile ? "✅" : "📄"}</div>
                <div style={{ fontSize: "14px", color: invoiceFile ? "#34d399" : "#94a3b8", fontWeight: 500 }}>
                  {invoiceFile ? invoiceFile.name : "Drop invoice PDF/image here or click to browse"}
                </div>
                {!invoiceFile && <div style={{ fontSize: "12px", color: "#475569", marginTop: "6px" }}>Supports PDF, PNG, JPG, WEBP</div>}
              </div>

              {/* Form */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                {[
                  { key: "company", label: "Company Name", placeholder: "Acme Corp Ltd." },
                  { key: "amount", label: "Invoice Amount (USD)", placeholder: "50,000" },
                  { key: "buyer", label: "Buyer / Client", placeholder: "Global Trade Co." },
                  { key: "dueDate", label: "Due Date", placeholder: "", type: "date" },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="form-label">{f.label}</label>
                    <input
                      type={f.type || "text"}
                      className="form-input"
                      placeholder={f.placeholder}
                      value={form[f.key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    />
                  </div>
                ))}
              </div>
              <div style={{ marginBottom: "24px" }}>
                <label className="form-label">Stablecoin Currency</label>
                <select className="form-input" value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}
                  style={{ cursor: "pointer" }}>
                  <option value="USDC">USDC</option>
                  <option value="USDT">USDT</option>
                  <option value="DAI">DAI</option>
                </select>
              </div>

              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={() => setStep("kyc")} className="btn-primary"
                style={{ width: "100%", fontSize: "14px", padding: "14px" }}
                disabled={!invoiceFile}>
                Continue to KYC →
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* STEP 2: KYC */}
        {step === "kyc" && (
          <motion.div key="kyc" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <div className="glass-card" style={{ padding: "32px" }}>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "22px", fontWeight: 700, color: "#f1f5f9", marginBottom: "8px" }}>KYC Verification</h2>
              <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "28px" }}>Upload identity documents for AML/KYC compliance.</p>

              {[
                { label: "Government ID / Passport", icon: "🪪" },
                { label: "Business Registration Certificate", icon: "🏢" },
              ].map((doc, i) => (
                <div key={i} style={{ marginBottom: "16px" }}>
                  <label className="form-label">{doc.icon} {doc.label}</label>
                  <div {...getKycProps()} style={{
                    border: `2px dashed ${kycDrag ? "#8b5cf6" : kycFile && i === 0 ? "#10b981" : "rgba(255,255,255,0.08)"}`,
                    borderRadius: "10px", padding: "20px", textAlign: "center", cursor: "pointer",
                    background: "rgba(255,255,255,0.02)", transition: "all 0.3s",
                  }}>
                    <input {...getKycInput()} />
                    <div style={{ fontSize: "13px", color: kycFile && i === 0 ? "#34d399" : "#64748b" }}>
                      {kycFile && i === 0 ? `✓ ${kycFile.name}` : "Click or drag to upload"}
                    </div>
                  </div>
                </div>
              ))}

              <div style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: "10px", padding: "14px", marginBottom: "24px", marginTop: "8px" }}>
                <div style={{ fontSize: "12px", color: "#fbbf24", display: "flex", gap: "8px" }}>
                  <span>⚠️</span>
                  <span>Documents are encrypted and stored on IPFS. Only hash references are stored on-chain. Your data is never shared with third parties.</span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "12px" }}>
                <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setStep("upload")}>← Back</button>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={runPipeline} className="btn-primary" style={{ flex: 2 }}>
                  Start Verification Pipeline →
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 3: Verifying */}
        {step === "verifying" && (
          <motion.div key="verifying" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            <div className="glass-card" style={{ padding: "48px 32px", textAlign: "center" }}>
              <div style={{ width: 70, height: 70, borderRadius: "50%", background: "rgba(59,130,246,0.15)", border: "2px solid rgba(59,130,246,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: "28px" }} className="animate-pulse-ring">🔍</div>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "22px", fontWeight: 700, color: "#f1f5f9", marginBottom: "8px" }}>Verification Pipeline Running</h2>
              <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "32px" }}>OCR extraction → Data validation → Fraud detection</p>
              <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: "8px", height: "8px", overflow: "hidden", marginBottom: "16px" }}>
                <motion.div style={{ height: "100%", background: "linear-gradient(90deg, #3b82f6, #8b5cf6)", borderRadius: "8px", width: `${progress}%` }} />
              </div>
              <div style={{ fontSize: "28px", fontWeight: 800, color: "#3b82f6", fontFamily: "'Space Grotesk',sans-serif" }}>{progress}%</div>
              {[
                { label: "OCR Text Extraction", done: progress > 30 },
                { label: "Schema Validation", done: progress > 55 },
                { label: "Fraud Anomaly Detection", done: progress > 80 },
              ].map((task, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "12px", justifyContent: "center" }}>
                  <span style={{ fontSize: "14px" }}>{task.done ? "✅" : "⏳"}</span>
                  <span style={{ fontSize: "13px", color: task.done ? "#34d399" : "#64748b" }}>{task.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* STEP 4: AI Scoring */}
        {step === "scoring" && (
          <motion.div key="scoring" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="glass-card" style={{ padding: "40px 32px", textAlign: "center" }}>
              <div style={{ fontSize: "40px", marginBottom: "16px" }}>🤖</div>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "22px", fontWeight: 700, color: "#f1f5f9", marginBottom: "8px" }}>AI Risk Scoring</h2>
              <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "32px" }}>XGBoost ML model evaluating default probability...</p>
              <div style={{ position: "relative", width: 160, height: 160, margin: "0 auto 24px" }}>
                <svg viewBox="0 0 160 160" style={{ transform: "rotate(-90deg)", width: "100%", height: "100%" }}>
                  <circle cx="80" cy="80" r="68" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
                  <motion.circle cx="80" cy="80" r="68" fill="none" stroke="#10b981" strokeWidth="12" strokeLinecap="round"
                    strokeDasharray={427} initial={{ strokeDashoffset: 427 }}
                    animate={{ strokeDashoffset: 427 - (427 * (100 - riskScore) / 100) }}
                    transition={{ duration: 1.5, ease: "easeOut" }} />
                </svg>
                <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: "36px", fontWeight: 800, color: "#10b981", fontFamily: "'Space Grotesk',sans-serif" }}>{riskScore}</span>
                  <span style={{ fontSize: "12px", color: "#64748b" }}>/ 100</span>
                </div>
              </div>
              <div className="badge badge-green" style={{ display: "inline-flex" }}>LOW RISK — APPROVED</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginTop: "24px" }}>
                {[
                  { label: "Credit History", val: "A+" },
                  { label: "Buyer Rating", val: "AA" },
                  { label: "Fraud Score", val: "0.02" },
                ].map((m, i) => (
                  <div key={i} style={{ background: "rgba(255,255,255,0.03)", borderRadius: "10px", padding: "14px" }}>
                    <div style={{ fontSize: "18px", fontWeight: 700, color: "#34d399" }}>{m.val}</div>
                    <div style={{ fontSize: "11px", color: "#475569" }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 5: Minting */}
        {step === "minting" && (
          <motion.div key="minting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="glass-card" style={{ padding: "48px 32px", textAlign: "center" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }} className="animate-float">⬡</div>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "22px", fontWeight: 700, color: "#f1f5f9", marginBottom: "8px" }}>Minting NFT on Polygon</h2>
              <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "24px" }}>Deploying ERC-721 token with IPFS metadata hash...</p>
              <div className="shimmer" style={{ height: "6px", borderRadius: "3px", marginBottom: "24px" }} />
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "12px", color: "#8b5cf6", background: "rgba(139,92,246,0.08)", borderRadius: "8px", padding: "12px" }}>
                Tx: 0x{Math.random().toString(16).slice(2, 18)}...
              </div>
            </div>
          </motion.div>
        )}

        {/* DONE */}
        {step === "done" && (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
            <div className="nft-card" style={{ padding: "40px 32px", textAlign: "center", position: "relative" }}>
              <div style={{ position: "relative", zIndex: 1 }}>
                <motion.div style={{ fontSize: "56px", marginBottom: "16px" }} animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: 2 }}>🎉</motion.div>
                <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "26px", fontWeight: 800, color: "#f1f5f9", marginBottom: "8px" }}>Invoice NFT Minted!</h2>
                <p style={{ color: "#94a3b8", fontSize: "14px", marginBottom: "28px" }}>Your invoice is now tokenized on Polygon and listed in the DeFi funding pool.</p>
                <div style={{ background: "rgba(0,0,0,0.3)", borderRadius: "12px", padding: "20px", marginBottom: "24px", textAlign: "left" }}>
                  {[
                    ["NFT Token ID", `#${nftId}`],
                    ["Network", "Polygon Mainnet"],
                    ["Risk Score", `${riskScore}/100 — Low`],
                    ["Invoice Amount", `$${form.amount || "50,000"}`],
                    ["Status", "Listed in DeFi Pool"],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: "13px" }}>
                      <span style={{ color: "#64748b" }}>{k}</span>
                      <span style={{ color: "#e2e8f0", fontWeight: 500 }}>{v}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: "12px" }}>
                  <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setView("marketplace")}>View NFT →</button>
                  <motion.button whileHover={{ scale: 1.02 }} className="btn-primary" style={{ flex: 2 }} onClick={() => setView("investors")}>
                    View Funding Pool →
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
