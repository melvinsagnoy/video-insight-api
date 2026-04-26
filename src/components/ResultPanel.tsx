"use client";

import { useState } from "react";
import type { AnalysisResult } from "@/lib/types";

const PLATFORM_ICONS: Record<string, string> = {
  youtube: "▶",
  tiktok: "♪",
  facebook: "f",
  instagram: "◈",
  twitter: "𝕏",
  unknown: "◉",
};

const PLATFORM_COLORS: Record<string, string> = {
  youtube: "#FF0000",
  tiktok: "#69C9D0",
  facebook: "#1877F2",
  instagram: "#E4405F",
  twitter: "#1DA1F2",
  unknown: "#E8FF47",
};

interface Props {
  result: AnalysisResult;
  url: string;
}

export default function ResultPanel({ result, url }: Props) {
  const [reactionCopied, setReactionCopied] = useState(false);
  const [transcriptCopied, setTranscriptCopied] = useState(false);
  const [showFullTranscript, setShowFullTranscript] = useState(false);

  const { platform, transcript, reaction } = result;

  const platformColor = PLATFORM_COLORS[platform] ?? "#E8FF47";
  const platformIcon = PLATFORM_ICONS[platform] ?? "◉";
  const platformLabel = platform.charAt(0).toUpperCase() + platform.slice(1);

  const truncatedTranscript =
    transcript.length > 600 ? transcript.slice(0, 600) + "…" : transcript;

  const handleCopyReaction = async () => {
    await navigator.clipboard.writeText(reaction);
    setReactionCopied(true);
    setTimeout(() => setReactionCopied(false), 2000);
  };

  const handleCopyTranscript = async () => {
    await navigator.clipboard.writeText(transcript);
    setTranscriptCopied(true);
    setTimeout(() => setTranscriptCopied(false), 2000);
  };

  const handleDownloadTranscript = () => {
    const blob = new Blob([transcript], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `transcript-${platform}.txt`;
    a.click();
  };

  return (
    <section className="px-4 pb-16 max-w-3xl mx-auto w-full stagger">
      {/* Platform badge */}
      <div className="flex items-center gap-3 mb-6 animate-fade-up">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold font-mono"
          style={{
            background: platformColor + "22",
            color: platformColor,
            border: `1px solid ${platformColor}33`,
          }}
        >
          {platformIcon}
        </div>
        <p className="font-display font-semibold text-paper text-sm">
          {platformLabel}
        </p>
      </div>

      {/* Reaction card */}
      <div className="gradient-border p-6 mb-4 animate-fade-up">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <h2 className="font-display font-bold text-paper text-base">
              My Take
            </h2>
          </div>
          <button
            onClick={handleCopyReaction}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-xs text-muted hover:text-paper transition-colors"
          >
            {reactionCopied ? "✓ Copied!" : "Copy"}
          </button>
        </div>

        <p className="font-body text-paper/90 text-sm leading-relaxed whitespace-pre-wrap">
          {reaction}
        </p>
      </div>

      {/* Transcript card */}
      <div className="gradient-border p-6 animate-fade-up">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white/30" />
            <h2 className="font-display font-bold text-paper text-base">
              Full Transcript
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyTranscript}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-xs text-muted hover:text-paper transition-colors"
            >
              {transcriptCopied ? "✓ Copied" : "Copy"}
            </button>
            <button
              onClick={handleDownloadTranscript}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-xs text-muted hover:text-paper transition-colors"
            >
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              .txt
            </button>
          </div>
        </div>

        <div
          className="rounded-xl p-4 font-mono text-xs text-paper/60 leading-relaxed"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          {showFullTranscript ? transcript : truncatedTranscript}
        </div>

        {transcript.length > 600 && (
          <button
            onClick={() => setShowFullTranscript(!showFullTranscript)}
            className="mt-3 text-xs text-accent/70 hover:text-accent transition-colors font-mono"
          >
            {showFullTranscript ? "▲ Show less" : "▼ Show full transcript"}
          </button>
        )}
      </div>
    </section>
  );
}