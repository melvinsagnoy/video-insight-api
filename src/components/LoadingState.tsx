"use client";

const steps = [
  { icon: "🔍", label: "Detecting platform" },
  { icon: "📄", label: "Extracting transcript" },
  { icon: "🧠", label: "AI is thinking…" },
  { icon: "✨", label: "Generating insights" },
];

export default function LoadingState() {
  return (
    <section className="px-4 pb-12 max-w-2xl mx-auto w-full">
      {/* Main card */}
      <div className="gradient-border p-8 text-center">
        {/* Animated circles */}
        <div className="relative w-20 h-20 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full border-2 border-accent/20 animate-ping" />
          <div
            className="absolute inset-2 rounded-full border-2 border-accent/40"
            style={{ animation: "spin 2s linear infinite" }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl">🎬</span>
          </div>
        </div>

        <p className="font-display font-bold text-paper text-lg mb-1">
          Analyzing your video
        </p>
        <p className="text-muted text-sm mb-10">
          This may take a moment, especially for longer videos
        </p>

        {/* Steps */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {steps.map((step, i) => (
            <div
              key={step.label}
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/3 border border-white/5"
              style={{ animation: `fadeUp 0.4s ease ${i * 80}ms forwards`, opacity: 0 }}
            >
              <span className="text-xl" style={{ animationDelay: `${i * 200}ms` }}>
                {step.icon}
              </span>
              <span className="text-xs text-muted text-center">{step.label}</span>
              <div className="w-full h-0.5 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full bg-accent/60 rounded-full"
                  style={{
                    animation: `loadBar 2s ease ${i * 600}ms infinite alternate`,
                    width: "0%",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skeleton preview */}
      <div className="mt-4 space-y-3">
        {[80, 100, 60, 90, 70].map((w, i) => (
          <div
            key={i}
            className="h-3 rounded-full shimmer"
            style={{ width: `${w}%`, opacity: 0, animation: `fadeIn 0.4s ease ${300 + i * 60}ms forwards` }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes loadBar {
          from { width: 0%; }
          to { width: 100%; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}
