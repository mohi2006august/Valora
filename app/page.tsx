"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Dashboard from "@/components/Dashboard";
import UploadFlow from "@/components/UploadFlow";
import InvestorPool from "@/components/InvestorPool";
import NFTMarketplace from "@/components/NFTMarketplace";
import PipelineView from "@/components/PipelineView";
import { Toaster } from "react-hot-toast";

export type AppView = "home" | "dashboard" | "upload" | "investors" | "marketplace" | "pipeline";

export default function Home() {
  const [view, setView] = useState<AppView>("home");

  return (
    <main className="animated-bg min-h-screen">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#0a1628",
            color: "#e2e8f0",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "10px",
            fontSize: "13px",
          },
        }}
      />
      <Navbar currentView={view} setView={setView} />
      {view === "home" && <HeroSection setView={setView} />}
      {view === "dashboard" && <Dashboard setView={setView} />}
      {view === "upload" && <UploadFlow setView={setView} />}
      {view === "investors" && <InvestorPool />}
      {view === "marketplace" && <NFTMarketplace />}
      {view === "pipeline" && <PipelineView />}
    </main>
  );
}
