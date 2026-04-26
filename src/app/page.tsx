"use client";

import { useState, useRef } from "react";
import URLInput from "@/components/URLInput";
import ResultPanel from "@/components/ResultPanel";
import LoadingState from "@/components/LoadingState";
import type { AnalysisResult } from "@/lib/types";

export default function Home() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentUrl, setCurrentUrl] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);

  const handleAnalyze = async (url: string) => {
    setLoading(true);
    setError(null);
    setResult(null);
    setCurrentUrl(url);

    try {
      const response = await fetch(
        `/api/analyze?url=${encodeURIComponent(url)}`
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setResult(data);
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Unknown error.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center px-4 pt-20 pb-12 text-center relative overflow-hidden">
        {/* Background orb */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(232,255,71,0.07) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-body text-muted animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse-soft" />
          GatherStarIce
        </div>

        {/* Title */}
        <h1
          className="font-display text-5xl sm:text-6xl md:text-7xl font-black tracking-tight mb-4 animate-fade-up"
          style={{ animationDelay: "60ms" }}
        >
          <span className="text-paper">Gather</span>
          <span
            className="text-transparent"
            style={{
              WebkitTextStroke: "1.5px rgba(232,255,71,0.8)",
            }}
          >
            StarIce
          </span>
        </h1>

        <p
          className="font-body text-muted text-base sm:text-lg max-w-md mb-12 leading-relaxed animate-fade-up"
          style={{ animationDelay: "120ms" }}
        >
          Gather ta maaayo ha!!!
        </p>

        {/* Input */}
        <div
          className="w-full max-w-2xl animate-fade-up"
          style={{ animationDelay: "180ms" }}
        >
          <URLInput onAnalyze={handleAnalyze} loading={loading} />
        </div>

        {/* Supported platforms */}
        <div
          className="flex items-center gap-3 mt-6 text-xs text-muted animate-fade-up"
          style={{ animationDelay: "240ms" }}
        >
          <span>Supports</span>
          {["YouTube", "TikTok", "Facebook", "Instagram", "Twitter/X"].map(
            (p) => (
              <span
                key={p}
                className="px-2 py-0.5 rounded bg-white/5 border border-white/10"
              >
                {p}
              </span>
            )
          )}
        </div>
      </section>

      {/* Error */}
      {error && (
        <section className="px-4 pb-8 max-w-2xl mx-auto w-full animate-fade-up">
          <div className="rounded-xl border border-red-500/20 bg-red-500/5 px-5 py-4 flex items-start gap-3">
            <span className="text-red-400 text-lg">⚠</span>
            <div>
              <p className="font-display font-semibold text-red-400 text-sm">
                Error
              </p>
              <p className="text-red-400/80 text-sm mt-0.5">{error}</p>
            </div>
          </div>
        </section>
      )}

      {/* Loading */}
      {loading && <LoadingState />}

      {/* Results */}
      {result && !loading && (
        <div ref={resultRef}>
          <ResultPanel result={result} url={currentUrl} />
        </div>
      )}

      {/* Footer */}
      <footer className="mt-auto pt-16 pb-8 text-center">
        <p className="text-xs text-muted/50 font-mono">
          GatherStarice — Melvin
        </p>
      </footer>
    </main>
  );
}
