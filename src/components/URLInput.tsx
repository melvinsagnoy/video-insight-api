"use client";

import { useState, type FormEvent } from "react";

interface Props {
  onAnalyze: (url: string) => void;
  loading: boolean;
}

export default function URLInput({ onAnalyze, loading }: Props) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) return;
    onAnalyze(trimmed);
  };

  const isValidUrl = url.startsWith("http://") || url.startsWith("https://");

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="relative flex items-center gradient-border overflow-hidden">
        {/* Icon */}
        <div className="absolute left-4 text-muted pointer-events-none">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
        </div>

        {/* Input */}
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste video URL — YouTube, TikTok, Facebook…"
          disabled={loading}
          className="
            w-full bg-transparent pl-11 pr-4 py-4 
            font-body text-paper placeholder:text-muted/50 text-sm
            focus:outline-none disabled:opacity-50
            rounded-2xl
          "
        />

        {/* Button */}
        <div className="pr-2 flex-shrink-0">
          <button
            type="submit"
            disabled={loading || !isValidUrl}
            className="
              relative flex items-center gap-2 px-5 py-2.5 rounded-xl
              font-display font-semibold text-sm text-ink
              bg-accent hover:bg-yellow-300
              disabled:opacity-40 disabled:cursor-not-allowed
              transition-all duration-200 active:scale-95
            "
            style={{
              boxShadow: isValidUrl && !loading
                ? "0 0 20px rgba(232,255,71,0.35)"
                : "none",
            }}
          >
            {loading ? (
              <>
                <span
                  className="w-3.5 h-3.5 border-2 border-ink/30 border-t-ink rounded-full animate-spin"
                />
                Analyzing
              </>
            ) : (
              <>
                Analyze
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
