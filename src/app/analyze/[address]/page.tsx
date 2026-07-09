"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAnalysis } from "@/hooks/useAnalysis";
import Navbar from "@/components/layout/Navbar";
import TerminalFooter from "@/components/layout/TerminalFooter";
import LoadingState from "@/components/analysis/LoadingState";
import AISummary from "@/components/analysis/AISummary";
import WalletIdentity from "@/components/analysis/WalletIdentity";
import WalletDNA from "@/components/analysis/WalletDNA";
import ChainJourney from "@/components/analysis/ChainJourney";
import ProtocolAffinity from "@/components/analysis/ProtocolAffinity";
import RiskSignals from "@/components/analysis/RiskSignals";
import ActivityTimeline from "@/components/analysis/ActivityTimeline";
import ContextObject from "@/components/analysis/ContextObject";

export default function AnalyzePage() {
  const params = useParams();
  const router = useRouter();
  const address = decodeURIComponent(params.address as string);
  const { data, error, isLoading, loadingStep, analyze } = useAnalysis();

  useEffect(() => {
    if (address) {
      analyze(address);
    }
  }, [address, analyze]);

  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />

      <div className="flex-1 max-w-5xl mx-auto w-full px-6 py-8 pb-20">
        {/* Back button */}
        <button
          onClick={() => router.push("/")}
          className="mb-6 flex items-center gap-2 text-xs text-muted hover:text-neon transition-colors font-[family-name:var(--font-jetbrains)]"
        >
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to search
        </button>

        {/* Loading */}
        {isLoading && <LoadingState currentStep={loadingStep} />}

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glow-card p-8 text-center"
            style={{ borderColor: "rgba(255, 59, 59, 0.3)" }}
          >
            <p className="text-risk-high text-sm font-[family-name:var(--font-jetbrains)] mb-4">
              {error}
            </p>
            <button
              onClick={() => analyze(address)}
              className="neon-button rounded text-xs"
            >
              Retry Analysis
            </button>
          </motion.div>
        )}

        {/* Results */}
        {data && (
          <div className="space-y-5">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-between mb-2"
            >
              <div>
                <h1 className="text-lg font-bold text-foreground">
                  Wallet Context
                </h1>
                <p className="text-xs text-muted font-[family-name:var(--font-jetbrains)] mt-0.5">
                  {address}
                </p>
              </div>
              <span className="text-[10px] text-muted font-[family-name:var(--font-jetbrains)]">
                {data.meta.processingTimeMs}ms · {data.meta.dataSource}
              </span>
            </motion.div>

            {/* AI Summary — Full width */}
            <AISummary
              summary={data.summary.aiSummary}
              behaviorSummary={data.summary.behaviorSummary}
            />

            {/* Identity + DNA — Side by side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <WalletIdentity
                identity={data.summary.identity}
                confidence={data.summary.identityConfidence}
                address={data.address}
                totalValueUSD={data.portfolio.totalValueUSD}
              />
              <WalletDNA traits={data.summary.walletDNA} />
            </div>

            {/* Chain Journey + Protocol Affinity — Side by side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <ChainJourney chains={data.chains} />
              <ProtocolAffinity protocols={data.protocols} />
            </div>

            {/* Risk + Activity — Side by side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <RiskSignals
                level={data.risk.level}
                score={data.risk.score}
                signals={data.risk.signals}
              />
              <ActivityTimeline
                totalTransactions={data.activity.totalTransactions}
                firstSeen={data.activity.firstSeen}
                lastSeen={data.activity.lastSeen}
                avgTxPerMonth={data.activity.avgTxPerMonth}
                activeMonths={data.activity.activeMonths}
              />
            </div>

            {/* Context Object — Full width */}
            <ContextObject context={data} />
          </div>
        )}
      </div>

      <TerminalFooter />
    </main>
  );
}
