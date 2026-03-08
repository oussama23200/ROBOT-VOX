"use client";

import { useState, useEffect, useRef } from "react";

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

function SendIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
    </svg>
  );
}

function ZapIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M7 2v11h3v9l7-12h-4l4-8z" />
    </svg>
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────

type RobotMode = "Assist" | "Patrol" | "Rest";
type Mood = "😊" | "😐" | "😴" | "😟" | "🤩";

interface ChatMessage {
  from: "user" | "robot";
  text: string;
  time: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const ROBOT_RESPONSES: Record<string, string[]> = {
  default: [
    "I'm here and ready to help! 🤖",
    "All systems operational. How can I assist?",
    "Understood! Processing your request...",
    "I'm monitoring your health data. Everything looks good!",
    "Standing by for your next command.",
  ],
  hello: ["Hello! Great to hear from you! 👋", "Hi there! How are you feeling today?"],
  help: ["I'm here to help! I can monitor your health, patrol the area, or just keep you company.", "Sure! What do you need help with?"],
  status: ["All systems green ✅ Battery at 72%, signal strong, health metrics normal.", "Running diagnostics... Everything is nominal!"],
  dance: ["💃 Initiating dance sequence! Watch me move!", "🕺 Dance mode activated! Boogie time!"],
  wave: ["👋 Waving at you! Hope you're having a great day!", "Hi! *waves enthusiastically*"],
  stop: ["Stopping all movement. Standing by.", "Halted. I'll wait for your next command."],
  follow: ["Following mode activated! I'll stay close to you.", "On my way! I'll keep a safe distance."],
};

const MOODS: { emoji: Mood; label: string; color: string }[] = [
  { emoji: "😊", label: "Happy", color: "bg-yellow-100 border-yellow-400" },
  { emoji: "🤩", label: "Excited", color: "bg-orange-100 border-orange-400" },
  { emoji: "😐", label: "Neutral", color: "bg-gray-100 border-gray-400" },
  { emoji: "😴", label: "Tired", color: "bg-indigo-100 border-indigo-400" },
  { emoji: "😟", label: "Worried", color: "bg-red-100 border-red-400" },
];

const ROBOT_COMMANDS = [
  { label: "👋 Wave", key: "wave", color: "bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200" },
  { label: "🚶 Follow", key: "follow", color: "bg-green-50 text-green-700 hover:bg-green-100 border-green-200" },
  { label: "🛑 Stop", key: "stop", color: "bg-red-50 text-red-700 hover:bg-red-100 border-red-200" },
  { label: "💃 Dance", key: "dance", color: "bg-purple-50 text-purple-700 hover:bg-purple-100 border-purple-200" },
];

const MODE_DESCRIPTIONS: Record<RobotMode, string> = {
  Assist: "Monitoring user health & ready to help",
  Patrol: "Scanning the area for safety",
  Rest: "Charging & in standby mode",
};

const MODE_COLORS: Record<RobotMode, string> = {
  Assist: "bg-green-500",
  Patrol: "bg-blue-500",
  Rest: "bg-indigo-400",
};

// Deterministic rotation index (avoids Math.random during render)
let _responseIdx = 0;
function pickResponse(arr: string[]): string {
  const result = arr[_responseIdx % arr.length];
  _responseIdx++;
  return result;
}

function getRobotResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const key of Object.keys(ROBOT_RESPONSES)) {
    if (key !== "default" && lower.includes(key)) {
      return pickResponse(ROBOT_RESPONSES[key]);
    }
  }
  return pickResponse(ROBOT_RESPONSES.default);
}

function getTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Home() {
  // ── Core state ──
  const [isTalking, setIsTalking] = useState(false);
  const [sosPressed, setSosPressed] = useState(false);
  const [robotMode, setRobotMode] = useState<RobotMode>("Assist");
  const [mood, setMood] = useState<Mood>("😊");
  const [showMoodPicker, setShowMoodPicker] = useState(false);
  const [lastCommand, setLastCommand] = useState<string | null>(null);
  const [commandFeedback, setCommandFeedback] = useState<string | null>(null);

  // ── Health metrics (live simulation) ──
  const [heartRate, setHeartRate] = useState(78);
  const [spo2, setSpo2] = useState(98);
  const [temp, setTemp] = useState(36.6);
  const [steps, setSteps] = useState(4230);

  // ── Chat ──
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { from: "robot", text: "Hello! I'm VOX, your smart assistant. How can I help you today? 🤖", time: getTime() },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isRobotTyping, setIsRobotTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // ── Live health simulation ──
  useEffect(() => {
    const interval = setInterval(() => {
      setHeartRate((v) => Math.min(110, Math.max(60, v + Math.round((Math.random() - 0.5) * 4))));
      setSpo2((v) => Math.min(100, Math.max(94, v + Math.round((Math.random() - 0.5) * 1))));
      setTemp((v) => parseFloat(Math.min(37.5, Math.max(36.0, v + (Math.random() - 0.5) * 0.1)).toFixed(1)));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // ── Auto-scroll chat ──
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isRobotTyping]);

  // ── Handlers ──
  const handleSos = () => {
    setSosPressed(true);
    setTimeout(() => setSosPressed(false), 3000);
  };

  const handleTalk = () => {
    setIsTalking((prev) => !prev);
  };

  const handleModeChange = (mode: RobotMode) => {
    setRobotMode(mode);
  };

  const handleCommand = (key: string, label: string) => {
    setLastCommand(key);
    const responses = ROBOT_RESPONSES[key] ?? ROBOT_RESPONSES.default;
    const response = pickResponse(responses);
    setCommandFeedback(response);
    // Add to chat
    setChatMessages((prev) => [
      ...prev,
      { from: "robot", text: response, time: getTime() },
    ]);
    setTimeout(() => {
      setLastCommand(null);
      setCommandFeedback(null);
    }, 3000);
  };

  const handleMoodSelect = (m: Mood) => {
    setMood(m);
    setShowMoodPicker(false);
  };

  const handleAddSteps = () => {
    setSteps((v) => Math.min(8000, v + Math.floor(Math.random() * 200 + 50)));
  };

  const handleSendChat = () => {
    const text = chatInput.trim();
    if (!text) return;
    const userMsg: ChatMessage = { from: "user", text, time: getTime() };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setIsRobotTyping(true);
    setTimeout(() => {
      const reply = getRobotResponse(text);
      setChatMessages((prev) => [...prev, { from: "robot", text: reply, time: getTime() }]);
      setIsRobotTyping(false);
    }, 1200 + Math.random() * 800);
  };

  const handleChatKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSendChat();
  };

  // ── Derived ──
  const heartStatus = heartRate < 60 ? "Low" : heartRate > 100 ? "High" : "Normal";
  const heartColor = heartRate > 100 ? "text-red-600" : heartRate < 60 ? "text-yellow-600" : "text-green-600";
  const spo2Status = spo2 >= 97 ? "Good" : spo2 >= 95 ? "Fair" : "Low";
  const spo2Color = spo2 < 95 ? "text-red-600" : spo2 < 97 ? "text-yellow-600" : "text-green-600";
  const tempStatus = temp > 37.2 ? "Elevated" : temp < 36.1 ? "Low" : "Normal";
  const tempColor = temp > 37.2 ? "text-red-600" : temp < 36.1 ? "text-blue-600" : "text-green-600";
  const stepsPercent = Math.round((steps / 8000) * 100);
  const currentMoodLabel = MOODS.find((m) => m.emoji === mood)?.label ?? "Happy";

  return (
    <main className="min-h-screen bg-green-50 font-[family-name:var(--font-geist-sans)]">
      <div className="max-w-sm mx-auto px-4 pb-8">

        {/* ── Header ── */}
        <header className="pt-8 pb-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-green-800 tracking-tight">VOX App</h1>
            <p className="text-sm text-green-600 mt-0.5">Smart Assistance Monitor</p>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-colors ${MODE_COLORS[robotMode]}`}>
            <RobotIcon className="w-6 h-6 text-white" />
          </div>
        </header>

        {/* ── Connection Status Banner ── */}
        <section className="mb-4 bg-white rounded-2xl p-4 shadow-sm border border-green-100">
          <p className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-3">
            Connection Status
          </p>
          <div className="flex gap-4">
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

        {/* ── Health Metrics (live) ── */}
        <section className="mb-4">
          <p className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-3 px-1">
            Health Data <span className="text-green-400 font-normal normal-case">· live</span>
          </p>
          <div className="grid grid-cols-3 gap-3">
            {/* Heart Rate */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-green-100 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center mb-2">
                <HeartIcon className="w-5 h-5 text-red-500 heartbeat-animation" />
              </div>
              <span className="text-xl font-bold text-gray-800 tabular-nums">{heartRate}</span>
              <span className="text-xs text-gray-400 mt-0.5">BPM</span>
              <span className={`text-xs font-medium mt-1 ${heartColor}`}>{heartStatus}</span>
            </div>

            {/* SpO2 */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-green-100 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mb-2">
                <DropletIcon className="w-5 h-5 text-blue-500" />
              </div>
              <span className="text-xl font-bold text-gray-800 tabular-nums">{spo2}%</span>
              <span className="text-xs text-gray-400 mt-0.5">SpO₂</span>
              <span className={`text-xs font-medium mt-1 ${spo2Color}`}>{spo2Status}</span>
            </div>

            {/* Temperature */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-green-100 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center mb-2">
                <ThermometerIcon className="w-5 h-5 text-orange-500" />
              </div>
              <span className="text-xl font-bold text-gray-800 tabular-nums">{temp}</span>
              <span className="text-xs text-gray-400 mt-0.5">°C</span>
              <span className={`text-xs font-medium mt-1 ${tempColor}`}>{tempStatus}</span>
            </div>
          </div>
        </section>

        {/* ── Bracelet Status ── */}
        <section className="mb-4 bg-white rounded-2xl p-4 shadow-sm border border-green-100">
          <p className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-3">
            Bracelet Status
          </p>
          <div className="space-y-3">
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
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SyncIcon className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-600">Last Sync</span>
              </div>
              <span className="text-sm font-semibold text-gray-700">2 min ago</span>
            </div>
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

        {/* ── Robot Mode (interactive) ── */}
        <section className="mb-4 bg-white rounded-2xl p-4 shadow-sm border border-green-100">
          <p className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-3">
            Robot Mode
          </p>
          <div className="flex gap-2">
            {(["Assist", "Patrol", "Rest"] as RobotMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => handleModeChange(mode)}
                className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all active:scale-95 ${
                  robotMode === mode
                    ? `${MODE_COLORS[mode]} text-white shadow-sm`
                    : "bg-green-50 text-green-700 hover:bg-green-100"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 bg-green-50 rounded-xl px-3 py-2">
            <span className={`w-2 h-2 rounded-full blink-dot ${MODE_COLORS[robotMode]}`} />
            <span className="text-sm text-green-700 font-medium">
              <strong>{robotMode}</strong> — {MODE_DESCRIPTIONS[robotMode]}
            </span>
          </div>
        </section>

        {/* ── Robot Commands ── */}
        <section className="mb-4 bg-white rounded-2xl p-4 shadow-sm border border-green-100">
          <p className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-3">
            Robot Commands
          </p>
          <div className="grid grid-cols-2 gap-2">
            {ROBOT_COMMANDS.map((cmd) => (
              <button
                key={cmd.key}
                onClick={() => handleCommand(cmd.key, cmd.label)}
                className={`py-3 px-3 rounded-xl text-sm font-semibold border transition-all active:scale-95 ${cmd.color} ${
                  lastCommand === cmd.key ? "ring-2 ring-offset-1 ring-current opacity-80" : ""
                }`}
              >
                {cmd.label}
              </button>
            ))}
          </div>
          {commandFeedback && (
            <div className="mt-3 flex items-start gap-2 bg-green-50 rounded-xl px-3 py-2 animate-pulse">
              <ZapIcon className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
              <p className="text-sm text-green-700">{commandFeedback}</p>
            </div>
          )}
        </section>

        {/* ── SOS + Talk ── */}
        <section className="mb-4 grid grid-cols-2 gap-3">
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

        {/* ── Chat with Robot ── */}
        <section className="mb-4 bg-white rounded-2xl shadow-sm border border-green-100 overflow-hidden">
          <div className="px-4 pt-4 pb-2">
            <p className="text-xs font-semibold text-green-700 uppercase tracking-wider">
              Chat with VOX
            </p>
          </div>
          {/* Messages */}
          <div className="px-4 pb-2 space-y-2 max-h-52 overflow-y-auto">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
                    msg.from === "user"
                      ? "bg-green-500 text-white rounded-br-sm"
                      : "bg-green-50 text-gray-700 rounded-bl-sm border border-green-100"
                  }`}
                >
                  <p>{msg.text}</p>
                  <p className={`text-xs mt-0.5 ${msg.from === "user" ? "text-green-100" : "text-gray-400"}`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
            {isRobotTyping && (
              <div className="flex justify-start">
                <div className="bg-green-50 border border-green-100 rounded-2xl rounded-bl-sm px-4 py-2">
                  <div className="flex gap-1 items-center h-4">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          {/* Input */}
          <div className="px-4 pb-4 pt-2 flex gap-2 border-t border-green-50">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={handleChatKeyDown}
              placeholder="Message VOX..."
              className="flex-1 bg-green-50 rounded-xl px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-2 focus:ring-green-300 border border-green-100"
            />
            <button
              onClick={handleSendChat}
              disabled={!chatInput.trim()}
              className="w-9 h-9 rounded-xl bg-green-500 flex items-center justify-center text-white disabled:opacity-40 hover:bg-green-600 active:scale-95 transition-all shrink-0"
            >
              <SendIcon className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* ── Daily Activity ── */}
        <section className="bg-white rounded-2xl p-4 shadow-sm border border-green-100">
          <p className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-3">
            Daily Activity
          </p>
          <div className="space-y-4">
            {/* Steps — tappable */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleAddSteps}
                    className="w-7 h-7 rounded-lg bg-green-100 flex items-center justify-center active:scale-90 transition-transform hover:bg-green-200"
                    title="Tap to add steps"
                  >
                    <FootstepsIcon className="w-4 h-4 text-green-600" />
                  </button>
                  <span className="text-sm text-gray-600">Steps</span>
                </div>
                <span className="text-sm font-bold text-gray-800 tabular-nums">{steps.toLocaleString()} / 8,000</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-400 rounded-full transition-all duration-500"
                  style={{ width: `${stepsPercent}%` }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {stepsPercent}% of daily goal
                {steps >= 8000 && " 🎉 Goal reached!"}
                {steps < 8000 && " · Tap 👟 to add steps"}
              </p>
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

            {/* Mood — interactive picker */}
            <div>
              <button
                onClick={() => setShowMoodPicker((v) => !v)}
                className="w-full flex items-center justify-between bg-green-50 rounded-xl px-3 py-3 hover:bg-green-100 transition-colors active:scale-[0.98]"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-yellow-100 flex items-center justify-center">
                    <span className="text-sm">{mood}</span>
                  </div>
                  <span className="text-sm text-gray-600">Mood Status</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-lg">{mood}</span>
                  <span className="text-sm font-semibold text-green-700">{currentMoodLabel}</span>
                  <span className="text-xs text-gray-400 ml-1">{showMoodPicker ? "▲" : "▼"}</span>
                </div>
              </button>
              {showMoodPicker && (
                <div className="mt-2 grid grid-cols-5 gap-1.5">
                  {MOODS.map((m) => (
                    <button
                      key={m.emoji}
                      onClick={() => handleMoodSelect(m.emoji)}
                      className={`flex flex-col items-center gap-1 py-2 rounded-xl border-2 transition-all active:scale-90 ${
                        mood === m.emoji ? m.color : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                      }`}
                    >
                      <span className="text-xl">{m.emoji}</span>
                      <span className="text-xs text-gray-500">{m.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="mt-6 text-center">
          <p className="text-xs text-green-400">VOX App v1.1 · All systems operational</p>
        </footer>
      </div>
    </main>
  );
}
