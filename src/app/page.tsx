"use client";

import { useState } from "react";

// ─── Icons (inline SVG components) ───────────────────────────────────────────

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function DropletIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" />
      <path d="M12 2a10 10 0 100 20A10 10 0 0012 2zm0 18a8 8 0 110-16 8 8 0 010 16z" />
      <path d="M12 2c-2.5 0-7 5.5-7 10a7 7 0 0014 0c0-4.5-4.5-10-7-10z" />
    </svg>
  );
}

function ThermometerIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M15 13V5a3 3 0 00-6 0v8a5 5 0 106 0zm-3 7a3 3 0 110-6 3 3 0 010 6z" />
    </svg>
  );
}

function WatchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="5" y="2" width="14" height="20" rx="7" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function RobotIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h3a3 3 0 013 3v8a3 3 0 01-3 3H8a3 3 0 01-3-3v-8a3 3 0 013-3h3V5.73A2 2 0 0110 4a2 2 0 012-2zM8 9a1 1 0 00-1 1v8a1 1 0 001 1h8a1 1 0 001-1v-8a1 1 0 00-1-1H8zm1 2h2v2H9v-2zm4 0h2v2h-2v-2zm-4 4h6v2H9v-2z" />
    </svg>
  );
}

function BatteryIcon({ className, level }: { className?: string; level: number }) {
  const fill = level > 20 ? (level > 50 ? "#22c55e" : "#f59e0b") : "#ef4444";
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="7" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M20 10v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <rect x="3.5" y="8.5" width={`${(level / 100) * 15}`} height="7" rx="1" fill={fill} />
    </svg>
  );
}

function SosIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
    </svg>
  );
}

function MicIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm-1-9c0-.55.45-1 1-1s1 .45 1 1v6c0 .55-.45 1-1 1s-1-.45-1-1V5zm6 6c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
    </svg>
  );
}

function FootstepsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-3.6 13.9l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1l-5.2 2.2v4.7h2v-3.4l1.8-.7-1.6 8.1-4.9-1-.4 2 7 1.4z" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 3a9 9 0 109 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 01-4.4 2.26 5.403 5.403 0 01-3.14-9.8c-.44-.06-.9-.1-1.36-.1z" />
    </svg>
  );
}

function SmileIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
    </svg>
  );
}

function WifiIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3a4.237 4.237 0 00-6 0zm-4-4l2 2a7.074 7.074 0 0110 0l2-2C15.14 9.14 8.87 9.14 5 13z" />
    </svg>
  );
}

function SyncIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46A7.93 7.93 0 0020 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74A7.93 7.93 0 004 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z" />
    </svg>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Home() {
  const [isTalking, setIsTalking] = useState(false);
  const [sosPressed, setSosPressed] = useState(false);

  const handleSos = () => {
    setSosPressed(true);
    setTimeout(() => setSosPressed(false), 3000);
  };

  const handleTalk = () => {
    setIsTalking((prev) => !prev);
  };

  return (
    <main className="min-h-screen bg-green-50 font-[family-name:var(--font-geist-sans)]">
      {/* ── Mobile-width container ── */}
      <div className="max-w-sm mx-auto px-4 pb-8">

        {/* ── Header ── */}
        <header className="pt-8 pb-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-green-800 tracking-tight">VOX App</h1>
            <p className="text-sm text-green-600 mt-0.5">Smart Assistance Monitor</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center shadow-md">
            <RobotIcon className="w-6 h-6 text-white" />
          </div>
        </header>

        {/* ── Connection Status Banner ── */}
        <section className="mb-4 bg-white rounded-2xl p-4 shadow-sm border border-green-100">
          <p className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-3">
            Connection Status
          </p>
          <div className="flex gap-4">
            {/* Bracelet */}
            <div className="flex-1 flex items-center gap-2 bg-green-50 rounded-xl p-3">
              <WatchIcon className="w-5 h-5 text-green-600 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-gray-500">Bracelet</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500 blink-dot shrink-0" />
                  <span className="text-sm font-semibold text-green-700 truncate">Connected</span>
                </div>
              </div>
            </div>
            {/* Robot */}
            <div className="flex-1 flex items-center gap-2 bg-green-50 rounded-xl p-3">
              <RobotIcon className="w-5 h-5 text-green-600 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-gray-500">Robot</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500 blink-dot shrink-0" />
                  <span className="text-sm font-semibold text-green-700 truncate">Online</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Health Metrics ── */}
        <section className="mb-4">
          <p className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-3 px-1">
            Health Data
          </p>
          <div className="grid grid-cols-3 gap-3">
            {/* Heart Rate */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-green-100 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center mb-2">
                <HeartIcon className="w-5 h-5 text-red-500 heartbeat-animation" />
              </div>
              <span className="text-xl font-bold text-gray-800">78</span>
              <span className="text-xs text-gray-400 mt-0.5">BPM</span>
              <span className="text-xs text-green-600 font-medium mt-1">Normal</span>
            </div>

            {/* SpO2 */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-green-100 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mb-2">
                <DropletIcon className="w-5 h-5 text-blue-500" />
              </div>
              <span className="text-xl font-bold text-gray-800">98%</span>
              <span className="text-xs text-gray-400 mt-0.5">SpO₂</span>
              <span className="text-xs text-green-600 font-medium mt-1">Good</span>
            </div>

            {/* Temperature */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-green-100 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center mb-2">
                <ThermometerIcon className="w-5 h-5 text-orange-500" />
              </div>
              <span className="text-xl font-bold text-gray-800">36.6</span>
              <span className="text-xs text-gray-400 mt-0.5">°C</span>
              <span className="text-xs text-green-600 font-medium mt-1">Normal</span>
            </div>
          </div>
        </section>

        {/* ── Bracelet Status ── */}
        <section className="mb-4 bg-white rounded-2xl p-4 shadow-sm border border-green-100">
          <p className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-3">
            Bracelet Status
          </p>
          <div className="space-y-3">
            {/* Battery */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BatteryIcon className="w-6 h-6 text-green-600" level={72} />
                <span className="text-sm text-gray-600">Battery</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: "72%" }} />
                </div>
                <span className="text-sm font-semibold text-gray-700 w-8 text-right">72%</span>
              </div>
            </div>
            {/* Sync */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SyncIcon className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-600">Last Sync</span>
              </div>
              <span className="text-sm font-semibold text-gray-700">2 min ago</span>
            </div>
            {/* Signal */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <WifiIcon className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-600">Signal</span>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4].map((bar) => (
                  <div
                    key={bar}
                    className={`w-1.5 rounded-sm ${bar <= 3 ? "bg-green-500" : "bg-gray-200"}`}
                    style={{ height: `${bar * 4 + 4}px` }}
                  />
                ))}
                <span className="text-sm font-semibold text-gray-700 ml-1">Strong</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Robot Mode ── */}
        <section className="mb-4 bg-white rounded-2xl p-4 shadow-sm border border-green-100">
          <p className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-3">
            Robot Mode
          </p>
          <div className="flex gap-2">
            {[
              { label: "Assist", active: true },
              { label: "Patrol", active: false },
              { label: "Rest", active: false },
            ].map((mode) => (
              <button
                key={mode.label}
                className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${
                  mode.active
                    ? "bg-green-500 text-white shadow-sm"
                    : "bg-green-50 text-green-700 hover:bg-green-100"
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 bg-green-50 rounded-xl px-3 py-2">
            <span className="w-2 h-2 rounded-full bg-green-500 blink-dot" />
            <span className="text-sm text-green-700 font-medium">
              Currently in <strong>Assist</strong> mode — monitoring user
            </span>
          </div>
        </section>

        {/* ── SOS + Talk ── */}
        <section className="mb-4 grid grid-cols-2 gap-3">
          {/* SOS Button */}
          <button
            onClick={handleSos}
            className={`rounded-2xl p-5 flex flex-col items-center gap-2 shadow-sm transition-all active:scale-95 ${
              sosPressed
                ? "bg-red-600 shadow-red-300 shadow-lg"
                : "bg-red-500 hover:bg-red-600"
            }`}
          >
            <div className={`w-12 h-12 rounded-full bg-white/20 flex items-center justify-center ${sosPressed ? "pulse-animation" : ""}`}>
              <SosIcon className="w-7 h-7 text-white" />
            </div>
            <span className="text-white font-bold text-sm">
              {sosPressed ? "Calling..." : "SOS"}
            </span>
            <span className="text-red-100 text-xs text-center leading-tight">
              {sosPressed ? "Emergency services alerted" : "Emergency Call"}
            </span>
          </button>

          {/* Talk Button */}
          <button
            onClick={handleTalk}
            className={`rounded-2xl p-5 flex flex-col items-center gap-2 shadow-sm transition-all active:scale-95 ${
              isTalking
                ? "bg-green-600 shadow-green-300 shadow-lg"
                : "bg-green-500 hover:bg-green-600"
            }`}
          >
            <div className={`w-12 h-12 rounded-full bg-white/20 flex items-center justify-center ${isTalking ? "pulse-animation" : ""}`}>
              <MicIcon className="w-7 h-7 text-white" />
            </div>
            <span className="text-white font-bold text-sm">
              {isTalking ? "Listening..." : "Talk"}
            </span>
            <span className="text-green-100 text-xs text-center leading-tight">
              {isTalking ? "Tap to stop" : "Speak to Robot"}
            </span>
          </button>
        </section>

        {/* ── Daily Activity ── */}
        <section className="bg-white rounded-2xl p-4 shadow-sm border border-green-100">
          <p className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-3">
            Daily Activity
          </p>
          <div className="space-y-4">
            {/* Steps */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-green-100 flex items-center justify-center">
                    <FootstepsIcon className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-sm text-gray-600">Steps</span>
                </div>
                <span className="text-sm font-bold text-gray-800">4,230 / 8,000</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-green-400 rounded-full" style={{ width: "53%" }} />
              </div>
              <p className="text-xs text-gray-400 mt-1">53% of daily goal</p>
            </div>

            {/* Sleep */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-indigo-100 flex items-center justify-center">
                    <MoonIcon className="w-4 h-4 text-indigo-500" />
                  </div>
                  <span className="text-sm text-gray-600">Sleep</span>
                </div>
                <span className="text-sm font-bold text-gray-800">7h 20m</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-400 rounded-full" style={{ width: "92%" }} />
              </div>
              <p className="text-xs text-gray-400 mt-1">Excellent — above target</p>
            </div>

            {/* Mood */}
            <div className="flex items-center justify-between bg-green-50 rounded-xl px-3 py-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-yellow-100 flex items-center justify-center">
                  <SmileIcon className="w-4 h-4 text-yellow-500" />
                </div>
                <span className="text-sm text-gray-600">Mood Status</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg">😊</span>
                <span className="text-sm font-semibold text-green-700">Happy</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="mt-6 text-center">
          <p className="text-xs text-green-400">VOX App v1.0 · All systems operational</p>
        </footer>
      </div>
    </main>
  );
}
