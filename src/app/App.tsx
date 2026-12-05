import { useState, useRef, useEffect } from "react";
import {
  Home, Calendar, CheckSquare, FolderOpen, FileText,
  Target, BarChart2, User, Search, Plus, Bell, ChevronRight,
  ChevronLeft, Clock, Zap, TrendingUp, Award,
  Settings, Moon, Download, Share2, Info, LogOut,
  ArrowRight, Check, Circle, X, Filter, MoreHorizontal,
  Paperclip, Tag, Bookmark, Edit3,
  AlertCircle, ChevronDown, Hash, Grid, List, AlignLeft,
  Activity, Brain, Flame, Trophy, Sparkles,
  Heart, Droplets, Wind, Sun, Battery, RefreshCw,
  Watch, Bluetooth, Wifi, MessageSquare, Send,
  Mic, RotateCcw, Lightbulb, TrendingDown, BarChart,
  Eye, BookOpen, Coffee, Cpu, Layers, PieChart,
  Sunrise, Moon as MoonIcon, Star, Navigation
} from "lucide-react";
import {
  AreaChart, Area, BarChart as ReBarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, LineChart, Line, RadialBarChart,
  RadialBar, PieChart as RePieChart, Pie, Cell
} from "recharts";

// ─── Types ────────────────────────────────────────────────────────────────────
type Screen =
  | "splash" | "onboarding" | "login"
  | "home" | "calendar" | "tasks" | "projects" | "project-detail"
  | "notes" | "goals" | "stats" | "profile"
  | "add" | "search" | "notifications"
  | "health" | "ai" | "watch";

// ─── Nav ─────────────────────────────────────────────────────────────────────
const NAV_TABS = [
  { id: "home", icon: Home, label: "Home" },
  { id: "calendar", icon: Calendar, label: "Calendar" },
  { id: "tasks", icon: CheckSquare, label: "Tasks" },
  { id: "health", icon: Heart, label: "Health" },
  { id: "ai", icon: Brain, label: "AI" },
] as const;

function BottomNav({ active, onNav, onAdd }: { active: string; onNav: (s: Screen) => void; onAdd: () => void }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur border-t border-[#E5E7EB]">
      <div className="flex items-center justify-around h-16 px-1">
        {NAV_TABS.map(({ id, icon: Icon, label }) => (
          <button key={id} onClick={() => onNav(id as Screen)} className="flex flex-col items-center gap-0.5 px-2 py-2 rounded-xl">
            <Icon size={21} className={active === id ? "text-[#2563EB]" : "text-[#9CA3AF]"} strokeWidth={active === id ? 2.2 : 1.8} />
            <span className={`text-[10px] font-medium ${active === id ? "text-[#2563EB]" : "text-[#9CA3AF]"}`}>{label}</span>
          </button>
        ))}
        <button onClick={onAdd} className="w-12 h-12 rounded-full bg-[#2563EB] flex items-center justify-center shadow-lg shadow-blue-500/30 -mt-5">
          <Plus size={22} className="text-white" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}

// ─── Splash ───────────────────────────────────────────────────────────────────
function SplashScreen({ onDone }: { onDone: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-[#2563EB] cursor-pointer select-none" onClick={onDone}>
      <div className="relative mb-8">
        <div className="w-24 h-24 bg-white/15 rounded-[32px] flex items-center justify-center backdrop-blur-sm border border-white/20">
          <Brain size={44} className="text-white" strokeWidth={1.5} />
        </div>
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-white/30 rounded-full flex items-center justify-center">
          <Sparkles size={12} className="text-white" />
        </div>
      </div>
      <h1 className="text-[38px] font-bold text-white tracking-tight mb-2">Second Brain</h1>
      <p className="text-white/60 text-base font-medium">Your Personal Operating System</p>
      <div className="absolute bottom-16 flex flex-col items-center gap-3">
        <div className="flex gap-2">
          {[1,0,0].map((a,i) => <span key={i} className="h-1.5 rounded-full" style={{ width: a ? 24 : 8, backgroundColor: `rgba(255,255,255,${a ? 1 : 0.3})` }} />)}
        </div>
        <p className="text-white/40 text-xs">Tap to begin</p>
      </div>
    </div>
  );
}

// ─── Onboarding ───────────────────────────────────────────────────────────────
const OB = [
  { icon: Layers, title: "Organize your life.", desc: "One intelligent workspace for everything — tasks, notes, goals, and your health.", bg: "#EFF6FF", accent: "#2563EB" },
  { icon: FolderOpen, title: "Track your projects.", desc: "Visual progress, smart timelines, and team views keep every project on track.", bg: "#F0FDF4", accent: "#22C55E" },
  { icon: Flame, title: "Build better habits.", desc: "AI-powered streaks, recovery insights, and daily briefings shape your best self.", bg: "#FFFBEB", accent: "#F59E0B" },
];
function OnboardingScreen({ onDone }: { onDone: () => void }) {
  const [p, setP] = useState(0);
  const { icon: Icon, title, desc, bg, accent } = OB[p];
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 flex flex-col items-center justify-center px-8 transition-colors duration-500" style={{ backgroundColor: bg }}>
        <div className="w-28 h-28 rounded-[32px] flex items-center justify-center mb-8" style={{ backgroundColor: accent + "18" }}>
          <Icon size={52} style={{ color: accent }} strokeWidth={1.4} />
        </div>
        <h2 className="text-[30px] font-bold text-[#111827] text-center mb-4 leading-tight">{title}</h2>
        <p className="text-[#6B7280] text-base text-center leading-relaxed max-w-xs">{desc}</p>
      </div>
      <div className="bg-[#F8FAFC] px-6 pb-12 pt-8">
        <div className="flex justify-center gap-2 mb-7">
          {OB.map((_, i) => (
            <button key={i} onClick={() => setP(i)} className="h-2 rounded-full transition-all duration-300" style={{ width: i === p ? 24 : 8, backgroundColor: i === p ? accent : "#E5E7EB" }} />
          ))}
        </div>
        {p < 2 ? (
          <button onClick={() => setP(p + 1)} className="w-full h-14 rounded-2xl bg-[#2563EB] text-white font-semibold text-base flex items-center justify-center gap-2">
            Continue <ArrowRight size={18} />
          </button>
        ) : (
          <button onClick={onDone} className="w-full h-14 rounded-2xl bg-[#2563EB] text-white font-semibold text-base flex items-center justify-center gap-2">
            Get Started <Sparkles size={18} />
          </button>
        )}
        {p < 2 && <button onClick={onDone} className="w-full mt-3 h-10 text-[#6B7280] text-sm font-medium">Skip</button>}
      </div>
    </div>
  );
}

// ─── Login ────────────────────────────────────────────────────────────────────
function LoginScreen({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState("");
  return (
    <div className="flex flex-col h-full bg-[#F8FAFC] px-6 pt-16 pb-10">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-14 h-14 bg-[#2563EB] rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
          <Brain size={28} className="text-white" />
        </div>
        <div>
          <h1 className="text-[24px] font-bold text-[#111827]">Welcome back</h1>
          <p className="text-[#6B7280] text-sm">Your OS awaits</p>
        </div>
      </div>
      <div className="flex flex-col gap-3 mb-8">
        <button onClick={onDone} className="w-full h-14 rounded-2xl bg-white border border-[#E5E7EB] flex items-center gap-4 px-5 shadow-sm">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          <span className="font-medium text-[#111827]">Continue with Google</span>
        </button>
        <button onClick={onDone} className="w-full h-14 rounded-2xl bg-[#111827] flex items-center gap-4 px-5">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.07c1.34.07 2.27.77 3.06.84.93-.17 1.82-.77 2.79-.86 1.26.12 2.21.66 2.96 1.54-2.73 1.64-2.29 5.55.49 6.6-.48 1.29-1.15 2.61-2.3 3.49zM12.03 6.96C11.85 4.65 13.68 2.7 15.86 2.5c.28 2.64-2.39 4.7-3.83 4.46z"/>
          </svg>
          <span className="font-medium text-white">Continue with Apple</span>
        </button>
      </div>
      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 h-px bg-[#E5E7EB]" /><span className="text-[#9CA3AF] text-sm">or</span><div className="flex-1 h-px bg-[#E5E7EB]" />
      </div>
      <div className="h-14 rounded-2xl bg-white border border-[#E5E7EB] flex items-center px-5 gap-3 mb-4">
        <AlignLeft size={18} className="text-[#9CA3AF]" />
        <input type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} className="flex-1 text-[#111827] placeholder-[#9CA3AF] outline-none bg-transparent text-base" />
      </div>
      <button onClick={onDone} className="w-full h-14 rounded-2xl bg-[#2563EB] text-white font-semibold text-base">Continue with Email</button>
      <p className="text-center text-[#9CA3AF] text-xs mt-auto">
        By continuing you agree to our <span className="text-[#2563EB]">Terms</span> & <span className="text-[#2563EB]">Privacy Policy</span>
      </p>
    </div>
  );
}

// ─── AI Insight Banner ────────────────────────────────────────────────────────
function AIBanner({ text, icon }: { text: string; icon?: string }) {
  return (
    <div className="mx-5 mb-4 bg-gradient-to-r from-[#EFF6FF] to-[#F0FDF4] rounded-2xl px-4 py-3 flex items-start gap-3 border border-blue-100">
      <div className="w-7 h-7 rounded-xl bg-[#2563EB] flex items-center justify-center flex-shrink-0 mt-0.5">
        <Brain size={13} className="text-white" />
      </div>
      <div className="flex-1">
        <p className="text-[10px] font-semibold text-[#2563EB] mb-0.5">AI INSIGHT</p>
        <p className="text-xs text-[#374151] leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

// ─── Home ─────────────────────────────────────────────────────────────────────
function HomeScreen({ onNav }: { onNav: (s: Screen) => void }) {
  const [checked, setChecked] = useState<number[]>([2]);
  const tasks = [
    { id: 1, text: "Review Q3 strategy doc", priority: "high", time: "09:00" },
    { id: 2, text: "Call with design team", priority: "med", time: "11:00" },
    { id: 3, text: "Update project roadmap", priority: "med", time: "14:00" },
    { id: 4, text: "Write weekly reflection", priority: "low", time: "18:00" },
  ];
  return (
    <div className="flex flex-col h-full bg-[#F8FAFC] overflow-y-auto hide-scrollbar pb-24">
      <div className="px-5 pt-12 pb-4 flex items-center justify-between">
        <div>
          <p className="text-[#6B7280] text-sm font-medium">Good Morning ☀️</p>
          <h1 className="text-[28px] font-bold text-[#111827] tracking-tight">Zio</h1>
          <p className="text-[#9CA3AF] text-sm">Thursday, 6 August</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => onNav("watch")} className="w-9 h-9 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center">
            <Watch size={15} className="text-[#6B7280]" />
          </button>
          <button onClick={() => onNav("notifications")} className="w-9 h-9 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center relative">
            <Bell size={15} className="text-[#6B7280]" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#EF4444] rounded-full" />
          </button>
          <button onClick={() => onNav("profile")} className="w-9 h-9 rounded-full bg-[#2563EB] flex items-center justify-center">
            <span className="text-white text-xs font-bold">Z</span>
          </button>
        </div>
      </div>

      {/* AI Insight */}
      <AIBanner text='You slept 7h 20m and HRV is elevated. Peak focus window: 9–11 AM. Deep Work recommended.' />

      {/* Focus + Health row */}
      <div className="px-5 mb-4 grid grid-cols-2 gap-3">
        <div className="bg-[#2563EB] rounded-3xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <p className="text-blue-200 text-xs font-medium">Focus Score</p>
            <Zap size={14} className="text-blue-300" />
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-white text-[34px] font-bold leading-none">82%</p>
              <p className="text-blue-200 text-[10px] mt-1">↑ 4% vs yesterday</p>
            </div>
            <div className="relative w-14 h-14">
              <svg viewBox="0 0 56 56" className="w-full h-full -rotate-90">
                <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="5" />
                <circle cx="28" cy="28" r="22" fill="none" stroke="white" strokeWidth="5"
                  strokeDasharray={`${2*Math.PI*22*0.82} ${2*Math.PI*22}`} strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>
        <button onClick={() => onNav("health")} className="bg-white rounded-3xl p-4 border border-[#E5E7EB] flex flex-col justify-between text-left">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[#6B7280] text-xs font-medium">Recovery</p>
            <Heart size={14} className="text-[#EF4444]" />
          </div>
          <div>
            <p className="text-[#111827] text-[34px] font-bold leading-none">91%</p>
            <p className="text-[#22C55E] text-[10px] mt-1">● Excellent</p>
          </div>
        </button>
      </div>

      {/* Quick stats */}
      <div className="px-5 mb-4 grid grid-cols-4 gap-2">
        {[
          { label: "Sleep", value: "7h 20m", icon: MoonIcon, color: "#8B5CF6" },
          { label: "Steps", value: "8,420", icon: Navigation, color: "#22C55E" },
          { label: "Tasks", value: "7 left", icon: CheckSquare, color: "#2563EB" },
          { label: "HRV", value: "62ms", icon: Activity, color: "#EF4444" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-2.5 border border-[#E5E7EB] flex flex-col items-center text-center">
            <Icon size={14} style={{ color }} className="mb-1" />
            <p className="text-[11px] font-bold text-[#111827] leading-tight">{value}</p>
            <p className="text-[9px] text-[#9CA3AF]">{label}</p>
          </div>
        ))}
      </div>

      {/* Today's tasks */}
      <div className="px-5 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-semibold text-[#111827]">Today's Tasks</h2>
          <button onClick={() => onNav("tasks")} className="text-[#2563EB] text-sm font-medium flex items-center gap-0.5">See all <ChevronRight size={14} /></button>
        </div>
        <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
          {tasks.map((t, i) => (
            <div key={t.id} className={`flex items-center gap-3 px-4 py-3 ${i < tasks.length - 1 ? "border-b border-[#F9FAFB]" : ""}`}>
              <button onClick={() => setChecked(c => c.includes(t.id) ? c.filter(x => x !== t.id) : [...c, t.id])}
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${checked.includes(t.id) ? "bg-[#2563EB] border-[#2563EB]" : "border-[#D1D5DB]"}`}>
                {checked.includes(t.id) && <Check size={9} className="text-white" strokeWidth={3} />}
              </button>
              <span className={`text-sm flex-1 ${checked.includes(t.id) ? "line-through text-[#9CA3AF]" : "text-[#111827]"}`}>{t.text}</span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[#9CA3AF]">{t.time}</span>
                <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-md ${t.priority === "high" ? "bg-red-50 text-[#EF4444]" : t.priority === "med" ? "bg-blue-50 text-[#2563EB]" : "bg-gray-100 text-[#6B7280]"}`}>
                  {t.priority === "high" ? "H" : t.priority === "med" ? "M" : "L"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming */}
      <div className="px-5 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-semibold text-[#111827]">Upcoming</h2>
          <button onClick={() => onNav("calendar")} className="text-[#2563EB] text-sm font-medium flex items-center gap-0.5">Calendar <ChevronRight size={14} /></button>
        </div>
        <div className="flex flex-col gap-2">
          {[{ time:"09:00", title:"Team standup", dur:"30m", color:"#2563EB" },
            { time:"11:00", title:"Design review", dur:"1h", color:"#22C55E" },
            { time:"14:30", title:"Client call", dur:"45m", color:"#F59E0B" }].map(ev => (
            <div key={ev.title} className="bg-white rounded-2xl border border-[#E5E7EB] flex items-center gap-3 px-4 py-3">
              <div className="w-1 h-10 rounded-full flex-shrink-0" style={{ backgroundColor: ev.color }} />
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#111827]">{ev.title}</p>
                <p className="text-xs text-[#9CA3AF]">{ev.time} · {ev.dur}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Habits */}
      <div className="px-5 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-semibold text-[#111827]">Habits</h2>
          <span className="text-sm text-[#6B7280]">5/6 done</span>
        </div>
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4 grid grid-cols-3 gap-3">
          {[{ n:"Meditate",e:"🧘",d:true },{ n:"Exercise",e:"💪",d:true },{ n:"Read",e:"📚",d:true },
            { n:"Journal",e:"✍️",d:false },{ n:"Sleep 8h",e:"😴",d:true },{ n:"No sugar",e:"🥗",d:true }].map(h => (
            <div key={h.n} className={`rounded-xl p-2.5 flex flex-col items-center gap-1 ${h.d ? "bg-[#EFF6FF]" : "bg-[#F9FAFB]"}`}>
              <span className="text-xl">{h.e}</span>
              <span className={`text-[9px] font-medium text-center ${h.d ? "text-[#2563EB]" : "text-[#9CA3AF]"}`}>{h.n}</span>
              {h.d && <Check size={9} className="text-[#2563EB]" strokeWidth={3} />}
            </div>
          ))}
        </div>
      </div>

      {/* Quick notes */}
      <div className="px-5 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-semibold text-[#111827]">Quick Notes</h2>
          <button onClick={() => onNav("notes")} className="text-[#2563EB] text-sm font-medium flex items-center gap-0.5">See all <ChevronRight size={14} /></button>
        </div>
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-1">
          {[{ t:"Meeting prep",p:"Review slides, Q3 metrics...",c:"#FEF3C7" },
            { t:"Book ideas",p:"Deep Work, Atomic Habits...",c:"#F0FDF4" },
            { t:"Sprint goals",p:"Ship v2.0 feature set...",c:"#EFF6FF" }].map(n => (
            <div key={n.t} className="flex-shrink-0 w-44 rounded-2xl p-3.5 border border-[#E5E7EB]" style={{ backgroundColor: n.c }}>
              <p className="text-sm font-semibold text-[#111827] mb-1">{n.t}</p>
              <p className="text-xs text-[#6B7280] leading-relaxed">{n.p}</p>
            </div>
          ))}
        </div>
      </div>

      {/* AI quick nav */}
      <div className="px-5 mb-4">
        <div className="flex gap-2">
          <button onClick={() => onNav("ai")} className="flex-1 bg-[#111827] rounded-2xl p-3.5 flex items-center gap-3 text-left">
            <Brain size={18} className="text-[#2563EB]" />
            <div>
              <p className="text-white text-xs font-semibold">AI Assistant</p>
              <p className="text-[#6B7280] text-[10px]">Daily briefing ready</p>
            </div>
          </button>
          <button onClick={() => onNav("health")} className="flex-1 bg-white border border-[#E5E7EB] rounded-2xl p-3.5 flex items-center gap-3 text-left">
            <Heart size={18} className="text-[#EF4444]" />
            <div>
              <p className="text-[#111827] text-xs font-semibold">Health</p>
              <p className="text-[#9CA3AF] text-[10px]">Recovery: 91%</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Calendar ─────────────────────────────────────────────────────────────────
function CalendarScreen() {
  const [view, setView] = useState<"day"|"week"|"month">("week");
  const [sel, setSel] = useState(2);
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const dates = [4,5,6,7,8,9,10];
  const events = [
    { time:"09:00", title:"Team standup", color:"#2563EB", dur:1 },
    { time:"10:30", title:"Deep focus block", color:"#22C55E", dur:2 },
    { time:"14:00", title:"Client presentation", color:"#F59E0B", dur:1.5 },
    { time:"17:00", title:"Gym session", color:"#8B5CF6", dur:1 },
  ];
  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      <div className="px-5 pt-12 pb-3 flex items-center justify-between">
        <h1 className="text-[22px] font-bold text-[#111827]">Calendar</h1>
        <button className="h-9 px-3 rounded-xl bg-[#2563EB] text-white text-sm font-medium flex items-center gap-1.5">
          <Plus size={14} /> Add Event
        </button>
      </div>
      <div className="px-5 mb-3">
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-1 flex gap-1">
          {(["day","week","month"] as const).map(v => (
            <button key={v} onClick={() => setView(v)} className={`flex-1 h-9 rounded-xl text-sm font-medium capitalize ${view===v?"bg-[#2563EB] text-white":"text-[#6B7280]"}`}>{v}</button>
          ))}
        </div>
      </div>
      <div className="px-5 mb-4">
        <div className="flex gap-1.5 justify-between">
          {days.map((d,i) => (
            <button key={d} onClick={() => setSel(i)} className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-2xl ${sel===i?"bg-[#2563EB]":"bg-white border border-[#E5E7EB]"}`}>
              <span className={`text-[9px] font-medium ${sel===i?"text-blue-200":"text-[#9CA3AF]"}`}>{d}</span>
              <span className={`text-sm font-bold ${sel===i?"text-white":"text-[#111827]"}`}>{dates[i]}</span>
              {[1,3].includes(i) && <span className={`w-1 h-1 rounded-full ${sel===i?"bg-white/60":"bg-[#2563EB]"}`} />}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-24">
        {["08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00"].map(h => {
          const ev = events.find(e => e.time === h);
          return (
            <div key={h} className="flex gap-3 items-start mb-2">
              <span className="text-[10px] text-[#9CA3AF] w-10 pt-1 flex-shrink-0">{h}</span>
              <div className="flex-1 border-t border-[#F3F4F6] pt-1">
                {ev && <div className="rounded-2xl px-3 py-2.5" style={{ backgroundColor: ev.color+"15", borderLeft:`3px solid ${ev.color}` }}>
                  <p className="text-sm font-semibold" style={{ color: ev.color }}>{ev.title}</p>
                  <p className="text-[10px] text-[#9CA3AF] mt-0.5">{ev.time} · {ev.dur}h</p>
                </div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Tasks ────────────────────────────────────────────────────────────────────
function TasksScreen() {
  const [tab, setTab] = useState<"today"|"upcoming"|"done">("today");
  const [checked, setChecked] = useState<number[]>([]);
  const data: Record<string, { id:number;text:string;priority:string;time:string }[]> = {
    today:[
      {id:1,text:"Review Q3 strategy document",priority:"high",time:"09:00"},
      {id:2,text:"Design system component audit",priority:"med",time:"11:30"},
      {id:3,text:"Write weekly reflection note",priority:"low",time:"18:00"},
      {id:4,text:"Update project roadmap slides",priority:"high",time:"14:00"},
    ],
    upcoming:[
      {id:5,text:"Prepare Q4 budget forecast",priority:"high",time:"Fri"},
      {id:6,text:"Team retrospective session",priority:"med",time:"Thu"},
      {id:7,text:"Publish blog post draft",priority:"low",time:"Sat"},
    ],
    done:[
      {id:8,text:"Set up analytics dashboard",priority:"med",time:"Yesterday"},
      {id:9,text:"Onboarding call with new hire",priority:"high",time:"Yesterday"},
    ],
  };
  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      <div className="px-5 pt-12 pb-3 flex items-center justify-between">
        <h1 className="text-[22px] font-bold text-[#111827]">Tasks</h1>
        <div className="flex gap-2">
          <button className="w-9 h-9 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center"><Filter size={15} className="text-[#6B7280]" /></button>
          <button className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center"><Plus size={16} className="text-white" /></button>
        </div>
      </div>
      <div className="px-5 mb-3">
        <div className="h-11 rounded-2xl bg-white border border-[#E5E7EB] flex items-center gap-3 px-4">
          <Search size={14} className="text-[#9CA3AF]" />
          <input placeholder="Search tasks…" className="flex-1 text-sm placeholder-[#9CA3AF] outline-none bg-transparent text-[#111827]" />
        </div>
      </div>
      <div className="px-5 mb-4">
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-1 flex">
          {(["today","upcoming","done"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} className={`flex-1 h-9 rounded-xl text-sm font-medium capitalize ${tab===t?"bg-[#2563EB] text-white":"text-[#6B7280]"}`}>{t}</button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-24 flex flex-col gap-2">
        {data[tab].map(t => (
          <div key={t.id} className={`bg-white rounded-2xl border border-[#E5E7EB] px-4 py-3.5 flex items-center gap-3 ${tab==="done"?"opacity-60":""}`}>
            <button onClick={() => setChecked(c => c.includes(t.id)?c.filter(x=>x!==t.id):[...c,t.id])}
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${tab==="done"||checked.includes(t.id)?"bg-[#2563EB] border-[#2563EB]":"border-[#D1D5DB]"}`}>
              {(tab==="done"||checked.includes(t.id)) && <Check size={9} className="text-white" strokeWidth={3} />}
            </button>
            <div className="flex-1">
              <p className={`text-sm font-medium ${tab==="done"||checked.includes(t.id)?"line-through text-[#9CA3AF]":"text-[#111827]"}`}>{t.text}</p>
              <p className="text-[10px] text-[#9CA3AF] mt-0.5">{t.time}</p>
            </div>
            <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${t.priority==="high"?"bg-red-50 text-[#EF4444]":t.priority==="med"?"bg-blue-50 text-[#2563EB]":"bg-gray-100 text-[#6B7280]"}`}>
              {t.priority==="high"?"High":t.priority==="med"?"Med":"Low"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────
function ProjectsScreen({ onNav }: { onNav: (s: Screen) => void }) {
  const projects = [
    { name:"Second Brain App", progress:68, deadline:"Aug 20", status:"active", members:4, color:"#2563EB", tasks:12, done:8 },
    { name:"Brand Redesign", progress:42, deadline:"Sep 5", status:"active", members:2, color:"#22C55E", tasks:20, done:9 },
    { name:"API Integration", progress:90, deadline:"Aug 12", status:"review", members:3, color:"#F59E0B", tasks:8, done:7 },
    { name:"Marketing Campaign", progress:15, deadline:"Oct 1", status:"planning", members:5, color:"#8B5CF6", tasks:30, done:5 },
  ];
  const statusC: Record<string,string> = { active:"#22C55E", review:"#F59E0B", planning:"#9CA3AF" };
  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      <div className="px-5 pt-12 pb-3 flex items-center justify-between">
        <h1 className="text-[22px] font-bold text-[#111827]">Projects</h1>
        <button className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center"><Plus size={16} className="text-white" /></button>
      </div>
      <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-24 flex flex-col gap-3">
        {projects.map(p => (
          <button key={p.name} onClick={() => onNav("project-detail")} className="bg-white rounded-2xl border border-[#E5E7EB] p-5 text-left">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: p.color+"15" }}>
                  <FolderOpen size={17} style={{ color: p.color }} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#111827]">{p.name}</p>
                  <p className="text-xs text-[#9CA3AF]">Due {p.deadline}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: statusC[p.status] }} />
                <span className="text-xs capitalize text-[#6B7280]">{p.status}</span>
              </div>
            </div>
            <div className="mb-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-[#6B7280]">Progress</span>
                <span className="text-xs font-semibold text-[#111827]">{p.progress}%</span>
              </div>
              <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width:`${p.progress}%`, backgroundColor: p.color }} />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#6B7280]">{p.done}/{p.tasks} tasks</span>
              <div className="flex -space-x-2">
                {Array.from({length:Math.min(p.members,3)}).map((_,i) => (
                  <div key={i} className="w-6 h-6 rounded-full bg-[#E5E7EB] border-2 border-white flex items-center justify-center">
                    <span className="text-[8px] font-bold text-[#6B7280]">{String.fromCharCode(65+i)}</span>
                  </div>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Project Detail ───────────────────────────────────────────────────────────
function ProjectDetailScreen({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState("overview");
  const subtasks = [
    {id:1,text:"Setup design system tokens",done:true},
    {id:2,text:"Build component library",done:true},
    {id:3,text:"Implement navigation flow",done:false},
    {id:4,text:"User authentication screens",done:false},
    {id:5,text:"Dashboard & analytics views",done:false},
  ];
  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      <div className="px-5 pt-12 pb-3 flex items-center gap-3">
        <button onClick={onBack} className="w-9 h-9 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center"><ChevronLeft size={17} /></button>
        <h1 className="text-[20px] font-bold text-[#111827] flex-1">Second Brain App</h1>
        <button className="w-9 h-9 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center"><MoreHorizontal size={15} /></button>
      </div>
      <div className="px-5 mb-4">
        <div className="bg-[#2563EB] rounded-3xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-[10px] text-blue-200 bg-white/10 px-2 py-0.5 rounded-full">Active</span>
              <p className="text-white text-[32px] font-bold leading-tight mt-2">68%</p>
              <p className="text-blue-200 text-xs">Complete · Due Aug 20</p>
            </div>
            <div className="relative w-16 h-16">
              <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90">
                <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="6" />
                <circle cx="32" cy="32" r="26" fill="none" stroke="white" strokeWidth="6"
                  strokeDasharray={`${2*Math.PI*26*0.68} ${2*Math.PI*26}`} strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <div className="flex -space-x-2">
            {["A","B","C","D"].map((l,i) => (
              <div key={i} className="w-7 h-7 rounded-full bg-white/20 border-2 border-[#2563EB] flex items-center justify-center">
                <span className="text-[9px] font-bold text-white">{l}</span>
              </div>
            ))}
            <span className="text-blue-200 text-xs self-center ml-3">4 members</span>
          </div>
        </div>
      </div>
      <div className="px-5 mb-4">
        <div className="flex gap-1 bg-white border border-[#E5E7EB] rounded-2xl p-1">
          {["overview","tasks","notes","timeline"].map(t => (
            <button key={t} onClick={() => setTab(t)} className={`flex-1 h-8 rounded-xl text-xs font-medium capitalize ${tab===t?"bg-[#2563EB] text-white":"text-[#6B7280]"}`}>{t}</button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-24">
        {tab === "overview" && (
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3">
              {[{l:"Total Tasks",v:"12",icon:CheckSquare},{l:"Completed",v:"8",icon:Check},{l:"Files",v:"24",icon:Paperclip},{l:"Notes",v:"6",icon:FileText}].map(({l,v,icon:Icon}) => (
                <div key={l} className="bg-white rounded-2xl border border-[#E5E7EB] p-4">
                  <Icon size={14} className="text-[#2563EB] mb-2" />
                  <p className="text-[22px] font-bold text-[#111827]">{v}</p>
                  <p className="text-xs text-[#9CA3AF]">{l}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {tab === "tasks" && (
          <div className="flex flex-col gap-2">
            {subtasks.map(t => (
              <div key={t.id} className="bg-white rounded-2xl border border-[#E5E7EB] px-4 py-3.5 flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${t.done?"bg-[#2563EB] border-[#2563EB]":"border-[#D1D5DB]"}`}>
                  {t.done && <Check size={9} className="text-white" strokeWidth={3} />}
                </div>
                <p className={`text-sm ${t.done?"line-through text-[#9CA3AF]":"text-[#111827]"}`}>{t.text}</p>
              </div>
            ))}
          </div>
        )}
        {(tab === "notes" || tab === "timeline") && (
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-10 flex flex-col items-center gap-2">
            <FileText size={28} className="text-[#D1D5DB]" />
            <p className="text-sm text-[#9CA3AF] capitalize">{tab} is empty</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Notes ────────────────────────────────────────────────────────────────────
function NotesScreen() {
  const [view, setView] = useState<"grid"|"list">("grid");
  const notes = [
    {id:1,title:"Meeting prep",preview:"Review slides, Q3 metrics, demo…",tag:"Work",color:"#FEF3C7",pinned:true,date:"Today"},
    {id:2,title:"Book notes",preview:"Deep Work — key insight: batch…",tag:"Learning",color:"#F0FDF4",pinned:true,date:"Yesterday"},
    {id:3,title:"Sprint v2.0",preview:"Feature list: auth, onboarding…",tag:"Projects",color:"#EFF6FF",pinned:false,date:"Aug 4"},
    {id:4,title:"Weekly review",preview:"What went well, what to improve…",tag:"Habits",color:"#FDF4FF",pinned:false,date:"Aug 3"},
    {id:5,title:"Design tokens",preview:"Color system, spacing scale…",tag:"Design",color:"#FFF7ED",pinned:false,date:"Aug 2"},
  ];
  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      <div className="px-5 pt-12 pb-3 flex items-center justify-between">
        <h1 className="text-[22px] font-bold text-[#111827]">Notes</h1>
        <div className="flex gap-2">
          <button onClick={() => setView(v => v==="grid"?"list":"grid")} className="w-9 h-9 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center">
            {view==="grid"?<List size={15} className="text-[#6B7280]" />:<Grid size={15} className="text-[#6B7280]" />}
          </button>
          <button className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center"><Plus size={16} className="text-white" /></button>
        </div>
      </div>
      <div className="px-5 mb-3">
        <div className="h-11 rounded-2xl bg-white border border-[#E5E7EB] flex items-center gap-3 px-4">
          <Search size={14} className="text-[#9CA3AF]" />
          <input placeholder="Search notes…" className="flex-1 text-sm placeholder-[#9CA3AF] outline-none bg-transparent text-[#111827]" />
        </div>
      </div>
      <div className="px-5 mb-4 flex gap-2 overflow-x-auto hide-scrollbar">
        {["All","Pinned","Work","Learning","Projects"].map((t,i) => (
          <button key={t} className={`flex-shrink-0 px-3 h-7 rounded-xl text-xs font-medium ${i===0?"bg-[#2563EB] text-white":"bg-white text-[#6B7280] border border-[#E5E7EB]"}`}>{t}</button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-24">
        {view==="grid" ? (
          <div className="grid grid-cols-2 gap-3">
            {notes.map(n => (
              <div key={n.id} className="rounded-2xl p-4 border border-[#E5E7EB] min-h-[130px] flex flex-col" style={{ backgroundColor: n.color }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9px] font-semibold text-[#6B7280]">{n.tag}</span>
                  {n.pinned && <Bookmark size={11} className="text-[#F59E0B] fill-[#F59E0B]" />}
                </div>
                <p className="text-sm font-semibold text-[#111827] mb-1">{n.title}</p>
                <p className="text-xs text-[#6B7280] leading-relaxed flex-1">{n.preview}</p>
                <p className="text-[9px] text-[#9CA3AF] mt-2">{n.date}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {notes.map(n => (
              <div key={n.id} className="bg-white rounded-2xl border border-[#E5E7EB] px-4 py-3.5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex-shrink-0" style={{ backgroundColor: n.color }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-[#111827] truncate">{n.title}</p>
                    {n.pinned && <Bookmark size={10} className="text-[#F59E0B] fill-[#F59E0B]" />}
                  </div>
                  <p className="text-xs text-[#9CA3AF] truncate">{n.preview}</p>
                </div>
                <span className="text-[10px] text-[#9CA3AF]">{n.date}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Goals ────────────────────────────────────────────────────────────────────
function GoalsScreen() {
  const goals = [
    {title:"Ship Second Brain v1.0",cat:"Work",progress:68,deadline:"Aug 30",color:"#2563EB",mil:4,done:3},
    {title:"Read 24 books this year",cat:"Learning",progress:54,deadline:"Dec 31",color:"#22C55E",mil:24,done:13},
    {title:"Run 500km in 2025",cat:"Health",progress:38,deadline:"Dec 31",color:"#F59E0B",mil:10,done:4},
    {title:"Save €10,000",cat:"Finance",progress:62,deadline:"Dec 31",color:"#8B5CF6",mil:5,done:3},
  ];
  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      <div className="px-5 pt-12 pb-3 flex items-center justify-between">
        <h1 className="text-[22px] font-bold text-[#111827]">Goals</h1>
        <button className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center"><Plus size={16} className="text-white" /></button>
      </div>
      <div className="px-5 mb-4">
        <div className="bg-white rounded-3xl border border-[#E5E7EB] p-5 flex items-center gap-5">
          <div className="relative w-20 h-20 flex-shrink-0">
            <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
              <circle cx="40" cy="40" r="32" fill="none" stroke="#F3F4F6" strokeWidth="8" />
              <circle cx="40" cy="40" r="32" fill="none" stroke="#2563EB" strokeWidth="8"
                strokeDasharray={`${2*Math.PI*32*0.56} ${2*Math.PI*32}`} strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[15px] font-bold text-[#111827]">56%</span>
              <span className="text-[8px] text-[#9CA3AF]">avg</span>
            </div>
          </div>
          <div>
            <p className="text-[#6B7280] text-sm">Overall Progress</p>
            <p className="text-[22px] font-bold text-[#111827]">4 Active Goals</p>
            <p className="text-xs text-[#9CA3AF] mt-1">43 milestones · 23 done</p>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-24 flex flex-col gap-3">
        {goals.map(g => (
          <div key={g.title} className="bg-white rounded-2xl border border-[#E5E7EB] p-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="relative w-12 h-12 flex-shrink-0">
                <svg viewBox="0 0 48 48" className="w-full h-full -rotate-90">
                  <circle cx="24" cy="24" r="18" fill="none" stroke="#F3F4F6" strokeWidth="5" />
                  <circle cx="24" cy="24" r="18" fill="none" stroke={g.color} strokeWidth="5"
                    strokeDasharray={`${2*Math.PI*18*g.progress/100} ${2*Math.PI*18}`} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[9px] font-bold" style={{ color: g.color }}>{g.progress}%</span>
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#111827]">{g.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor:g.color+"15", color:g.color }}>{g.cat}</span>
                  <span className="text-[10px] text-[#9CA3AF]">Due {g.deadline}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#6B7280]">{g.done}/{g.mil} milestones</span>
              <div className="flex gap-1">
                {Array.from({length:Math.min(g.mil,8)}).map((_,i) => (
                  <div key={i} className="w-2 h-2 rounded-full" style={{ backgroundColor: i<g.done?g.color:"#E5E7EB" }} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Statistics ───────────────────────────────────────────────────────────────
function StatsScreen() {
  const weekData = [
    {day:"Mon",focus:4.5,tasks:8},{day:"Tue",focus:6.2,tasks:12},{day:"Wed",focus:3.8,tasks:6},
    {day:"Thu",focus:7.1,tasks:14},{day:"Fri",focus:5.5,tasks:10},{day:"Sat",focus:2,tasks:4},{day:"Sun",focus:1.5,tasks:2},
  ];
  const habitData = [
    {name:"Meditate",value:85,color:"#2563EB"},{name:"Exercise",value:71,color:"#22C55E"},
    {name:"Read",value:91,color:"#8B5CF6"},{name:"Journal",value:57,color:"#F59E0B"},
  ];
  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      <div className="px-5 pt-12 pb-3"><h1 className="text-[22px] font-bold text-[#111827]">Statistics</h1></div>
      <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-24">
        <div className="grid grid-cols-2 gap-3 mb-5">
          {[
            {label:"Focus Hours",value:"30.6h",sub:"this week",icon:Zap,color:"#2563EB"},
            {label:"Tasks Done",value:"56",sub:"this week",icon:CheckSquare,color:"#22C55E"},
            {label:"Habit Score",value:"76%",sub:"7-day avg",icon:Flame,color:"#F59E0B"},
            {label:"Deep Work",value:"18.4h",sub:"this week",icon:Brain,color:"#8B5CF6"},
          ].map(({label,value,sub,icon:Icon,color}) => (
            <div key={label} className="bg-white rounded-2xl border border-[#E5E7EB] p-4">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center mb-2" style={{ backgroundColor: color+"15" }}>
                <Icon size={14} style={{ color }} />
              </div>
              <p className="text-[22px] font-bold text-[#111827]">{value}</p>
              <p className="text-xs text-[#9CA3AF]">{label}</p>
              <p className="text-[9px] text-[#9CA3AF]">{sub}</p>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4 mb-4">
          <p className="text-sm font-semibold text-[#111827] mb-4">Focus Time</p>
          <ResponsiveContainer width="100%" height={110}>
            <AreaChart data={weekData} margin={{top:0,right:0,left:-30,bottom:0}}>
              <defs>
                <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{fontSize:10,fill:"#9CA3AF"}} axisLine={false} tickLine={false} />
              <YAxis tick={{fontSize:10,fill:"#9CA3AF"}} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{borderRadius:12,border:"none",boxShadow:"0 4px 16px rgba(0,0,0,0.1)",fontSize:11}} />
              <Area type="monotone" dataKey="focus" stroke="#2563EB" strokeWidth={2.5} fill="url(#fg)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4 mb-4">
          <p className="text-sm font-semibold text-[#111827] mb-4">Task Completion</p>
          <ResponsiveContainer width="100%" height={100}>
            <ReBarChart data={weekData} margin={{top:0,right:0,left:-30,bottom:0}}>
              <XAxis dataKey="day" tick={{fontSize:10,fill:"#9CA3AF"}} axisLine={false} tickLine={false} />
              <YAxis tick={{fontSize:10,fill:"#9CA3AF"}} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{borderRadius:12,border:"none",boxShadow:"0 4px 16px rgba(0,0,0,0.1)",fontSize:11}} />
              <Bar dataKey="tasks" fill="#2563EB" radius={[5,5,0,0]} />
            </ReBarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4">
          <p className="text-sm font-semibold text-[#111827] mb-4">Habit Breakdown</p>
          {habitData.map(h => (
            <div key={h.name} className="mb-3">
              <div className="flex items-center justify-between mb-1"><span className="text-sm text-[#374151]">{h.name}</span><span className="text-sm font-semibold text-[#111827]">{h.value}%</span></div>
              <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width:`${h.value}%`, backgroundColor:h.color }} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Profile ──────────────────────────────────────────────────────────────────
function ProfileScreen({ onNav }: { onNav: (s: Screen) => void }) {
  const sections = [
    { title:"Account", items:[{icon:User,label:"Edit Profile",color:"#2563EB"},{icon:Bell,label:"Notifications",color:"#F59E0B"},{icon:Moon,label:"Theme",color:"#8B5CF6"}] },
    { title:"Integrations", items:[{icon:Watch,label:"Smartwatch",color:"#22C55E"},{icon:Download,label:"Backup",color:"#6B7280"},{icon:Share2,label:"Export",color:"#9CA3AF"}] },
    { title:"App", items:[{icon:Settings,label:"Settings",color:"#374151"},{icon:Info,label:"About",color:"#6B7280"},{icon:LogOut,label:"Sign Out",color:"#EF4444"}] },
  ];
  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      <div className="px-5 pt-12 pb-3"><h1 className="text-[22px] font-bold text-[#111827]">Profile</h1></div>
      <div className="px-5 mb-5">
        <div className="bg-white rounded-3xl border border-[#E5E7EB] p-5 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#2563EB] flex items-center justify-center flex-shrink-0">
            <span className="text-2xl font-bold text-white">Z</span>
          </div>
          <div className="flex-1">
            <p className="text-[18px] font-bold text-[#111827]">Zio</p>
            <p className="text-sm text-[#6B7280]">zio@secondbrain.app</p>
            <div className="flex gap-3 mt-2">
              <span className="text-xs text-[#6B7280]"><span className="font-semibold text-[#111827]">142</span> tasks</span>
              <span className="text-xs text-[#6B7280]"><span className="font-semibold text-[#111827]">38</span> notes</span>
              <span className="text-xs text-[#6B7280]"><span className="font-semibold text-[#111827]">12</span> projects</span>
            </div>
          </div>
          <button className="w-9 h-9 rounded-xl bg-[#F3F4F6] flex items-center justify-center"><Edit3 size={13} className="text-[#6B7280]" /></button>
        </div>
      </div>
      <div className="px-5 mb-4">
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4 flex gap-3">
          {[{icon:"🔥",label:"21-day streak"},{icon:"🎯",label:"100 tasks"},{icon:"📚",label:"10 books"},{icon:"⚡",label:"Deep focus"}].map(a => (
            <div key={a.label} className="flex-1 flex flex-col items-center gap-1 p-2 rounded-xl bg-[#F9FAFB]">
              <span className="text-lg">{a.icon}</span>
              <span className="text-[8px] text-center text-[#6B7280] font-medium leading-tight">{a.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-24">
        {sections.map(sec => (
          <div key={sec.title} className="mb-4">
            <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-2 px-1">{sec.title}</p>
            <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
              {sec.items.map((item,i) => (
                <button key={item.label} onClick={() => item.label==="Smartwatch"?onNav("watch"):undefined}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 ${i<sec.items.length-1?"border-b border-[#F3F4F6]":""}`}>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor:item.color+"15" }}>
                    <item.icon size={14} style={{ color:item.color }} />
                  </div>
                  <span className={`text-sm font-medium flex-1 text-left ${item.label==="Sign Out"?"text-[#EF4444]":"text-[#111827]"}`}>{item.label}</span>
                  {item.label!=="Sign Out" && <ChevronRight size={13} className="text-[#D1D5DB]" />}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Add ─────────────────────────────────────────────────────────────────────
function AddScreen({ onClose }: { onClose: () => void }) {
  const options = [
    {icon:CheckSquare,label:"New Task",desc:"Add to today's list",color:"#2563EB"},
    {icon:FileText,label:"New Note",desc:"Capture a quick thought",color:"#22C55E"},
    {icon:FolderOpen,label:"New Project",desc:"Start a new project",color:"#F59E0B"},
    {icon:Target,label:"New Goal",desc:"Set a meaningful goal",color:"#8B5CF6"},
    {icon:Calendar,label:"New Event",desc:"Schedule on calendar",color:"#EF4444"},
  ];
  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      <div className="px-5 pt-12 pb-4 flex items-center justify-between">
        <h1 className="text-[22px] font-bold text-[#111827]">Create New</h1>
        <button onClick={onClose} className="w-9 h-9 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center"><X size={15} /></button>
      </div>
      <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-10 flex flex-col gap-3">
        {options.map(opt => (
          <button key={opt.label} onClick={onClose} className="bg-white rounded-2xl border border-[#E5E7EB] p-5 flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor:opt.color+"15" }}>
              <opt.icon size={20} style={{ color:opt.color }} />
            </div>
            <div className="flex-1">
              <p className="text-base font-semibold text-[#111827]">{opt.label}</p>
              <p className="text-sm text-[#9CA3AF]">{opt.desc}</p>
            </div>
            <ChevronRight size={15} className="text-[#D1D5DB]" />
          </button>
        ))}
        <div className="mt-2">
          <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">Quick Capture</p>
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4">
            <input placeholder="What's on your mind?" className="w-full text-sm text-[#111827] placeholder-[#9CA3AF] outline-none bg-transparent mb-3" />
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {[Hash,Calendar,AlertCircle].map((Icon,i) => (
                  <button key={i} className="w-8 h-8 rounded-lg bg-[#F3F4F6] flex items-center justify-center"><Icon size={12} className="text-[#6B7280]" /></button>
                ))}
              </div>
              <button className="h-8 px-4 rounded-xl bg-[#2563EB] text-white text-xs font-semibold">Add</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Search ───────────────────────────────────────────────────────────────────
function SearchScreen() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const results = [
    {type:"task",title:"Review Q3 strategy document",sub:"Today · High priority",icon:CheckSquare,color:"#2563EB"},
    {type:"note",title:"Meeting prep notes",sub:"Yesterday · Work",icon:FileText,color:"#22C55E"},
    {type:"project",title:"Second Brain App",sub:"Active · 68%",icon:FolderOpen,color:"#F59E0B"},
    {type:"goal",title:"Read 24 books",sub:"Learning · 54%",icon:Target,color:"#8B5CF6"},
    {type:"event",title:"Team standup",sub:"Today 09:00",icon:Calendar,color:"#EF4444"},
  ];
  const filtered = filter==="all"?results:results.filter(r=>r.type===filter);
  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      <div className="px-5 pt-12 pb-3">
        <h1 className="text-[22px] font-bold text-[#111827] mb-4">Search</h1>
        <div className="h-12 rounded-2xl bg-white border border-[#E5E7EB] flex items-center gap-3 px-4">
          <Search size={15} className="text-[#9CA3AF]" />
          <input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search everything…" className="flex-1 text-[#111827] placeholder-[#9CA3AF] outline-none bg-transparent text-sm" />
          {query && <button onClick={()=>setQuery("")}><X size={13} className="text-[#9CA3AF]" /></button>}
        </div>
      </div>
      <div className="px-5 mb-4 flex gap-2 overflow-x-auto hide-scrollbar">
        {["all","task","note","project","goal","event"].map(f => (
          <button key={f} onClick={()=>setFilter(f)} className={`flex-shrink-0 px-3 h-7 rounded-xl text-xs font-medium capitalize ${filter===f?"bg-[#2563EB] text-white":"bg-white text-[#6B7280] border border-[#E5E7EB]"}`}>{f}</button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-24">
        {!query && (
          <div className="mb-5">
            <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">Recent</p>
            <div className="flex flex-wrap gap-2">
              {["Q3 strategy","Design tokens","Morning routine","Sprint v2"].map(r => (
                <button key={r} onClick={()=>setQuery(r)} className="px-3 h-8 rounded-xl bg-white border border-[#E5E7EB] text-sm text-[#374151] flex items-center gap-1.5">
                  <Clock size={11} className="text-[#9CA3AF]" />{r}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="flex flex-col gap-2">
          {filtered.map((r,i) => (
            <button key={i} className="bg-white rounded-2xl border border-[#E5E7EB] px-4 py-3.5 flex items-center gap-3 text-left w-full">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor:r.color+"15" }}>
                <r.icon size={14} style={{ color:r.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#111827] truncate">{r.title}</p>
                <p className="text-xs text-[#9CA3AF]">{r.sub}</p>
              </div>
              <ChevronRight size={13} className="text-[#D1D5DB]" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Notifications ────────────────────────────────────────────────────────────
function NotificationsScreen() {
  const notifs = [
    {id:1,icon:"⏰",title:"Daily Check-in",body:"Time for your morning review",time:"8:00 AM",type:"reminder",unread:true},
    {id:2,icon:"🚨",title:"Deadline Today",body:"API Integration project due at 5 PM",time:"7:30 AM",type:"deadline",unread:true},
    {id:3,icon:"✅",title:"Task Completed",body:"You completed 12 tasks this week!",time:"Yesterday",type:"completed",unread:false},
    {id:4,icon:"🏆",title:"Achievement Unlocked",body:"21-day meditation streak!",time:"Yesterday",type:"achievement",unread:false},
    {id:5,icon:"🧠",title:"AI Insight",body:"Your peak focus window is 9–11 AM based on this week.",time:"2 days ago",type:"ai",unread:false},
  ];
  const bgC: Record<string,string> = { reminder:"#EFF6FF", deadline:"#FEF2F2", completed:"#F0FDF4", achievement:"#FFFBEB", ai:"#F5F3FF" };
  const dotC: Record<string,string> = { reminder:"#2563EB", deadline:"#EF4444", completed:"#22C55E", achievement:"#F59E0B", ai:"#8B5CF6" };
  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      <div className="px-5 pt-12 pb-3 flex items-center justify-between">
        <h1 className="text-[22px] font-bold text-[#111827]">Notifications</h1>
        <button className="text-[#2563EB] text-sm font-medium">Mark all read</button>
      </div>
      <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-10">
        {["Today","Earlier"].map((sec,si) => (
          <div key={sec} className="mb-4">
            <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">{sec}</p>
            {notifs.filter((_,i)=>si===0?i<2:i>=2).map(n => (
              <div key={n.id} className="bg-white rounded-2xl border border-[#E5E7EB] px-4 py-3.5 flex items-start gap-3 mb-2">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 text-xl" style={{ backgroundColor:bgC[n.type] }}>{n.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#111827]">{n.title}</p>
                    <span className="text-[10px] text-[#9CA3AF]">{n.time}</span>
                  </div>
                  <p className="text-xs text-[#6B7280] mt-0.5">{n.body}</p>
                </div>
                {n.unread && <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ backgroundColor:dotC[n.type] }} />}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── HEALTH DASHBOARD ─────────────────────────────────────────────────────────
function HealthScreen({ onNav }: { onNav: (s: Screen) => void }) {
  const sleepData = [
    {t:"11pm",stage:1},{t:"12am",stage:3},{t:"1am",stage:4},{t:"2am",stage:4},{t:"3am",stage:2},
    {t:"4am",stage:3},{t:"5am",stage:4},{t:"6am",stage:2},{t:"6:20am",stage:1},
  ];
  const hrData = [
    {t:"00",hr:58},{t:"02",hr:55},{t:"04",hr:52},{t:"06",hr:61},{t:"08",hr:72},{t:"10",hr:68},
    {t:"12",hr:75},{t:"14",hr:70},{t:"16",hr:80},{t:"18",hr:74},{t:"20",hr:65},{t:"22",hr:60},
  ];
  const weekSteps = [
    {d:"M",s:7200},{d:"T",s:9100},{d:"W",s:6800},{d:"T",s:8420},{d:"F",s:10200},{d:"S",s:5500},{d:"S",s:3200},
  ];
  const sleepStages = [
    {name:"Awake",value:8,color:"#F59E0B"},{name:"REM",value:22,color:"#8B5CF6"},
    {name:"Light",value:42,color:"#60A5FA"},{name:"Deep",value:28,color:"#2563EB"},
  ];

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      <div className="px-5 pt-12 pb-3 flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-bold text-[#111827]">Health</h1>
          <p className="text-xs text-[#9CA3AF]">Synced 2 min ago · Apple Watch</p>
        </div>
        <button onClick={() => onNav("watch")} className="h-8 px-3 rounded-xl bg-[#F0FDF4] border border-[#D1FAE5] text-[#22C55E] text-xs font-semibold flex items-center gap-1.5">
          <Watch size={12} /> Connected
        </button>
      </div>

      {/* AI Health Insight */}
      <AIBanner text='You slept 7h 20m with 28% deep sleep. HRV 62ms is above your baseline. Excellent recovery — schedule Deep Work before noon.' />

      <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-24">

        {/* Recovery + Energy row */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-[#2563EB] rounded-3xl p-4 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <p className="text-blue-200 text-xs">Recovery</p>
              <Battery size={14} className="text-blue-300" />
            </div>
            <p className="text-white text-[34px] font-bold leading-none">91%</p>
            <p className="text-blue-200 text-[10px] mt-1">● Excellent</p>
          </div>
          <div className="bg-white rounded-3xl border border-[#E5E7EB] p-4 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[#6B7280] text-xs">Energy Level</p>
              <Zap size={14} className="text-[#F59E0B]" />
            </div>
            <p className="text-[#111827] text-[34px] font-bold leading-none">87%</p>
            <p className="text-[#22C55E] text-[10px] mt-1">↑ High</p>
          </div>
        </div>

        {/* Key metrics grid */}
        <div className="grid grid-cols-3 gap-2.5 mb-4">
          {[
            {label:"Sleep",value:"7h 20m",icon:MoonIcon,color:"#8B5CF6",sub:""},
            {label:"HRV",value:"62 ms",icon:Activity,color:"#2563EB",sub:"↑ +4"},
            {label:"Resting HR",value:"52 bpm",icon:Heart,color:"#EF4444",sub:""},
            {label:"Steps",value:"8,420",icon:Navigation,color:"#22C55E",sub:"84%"},
            {label:"Calories",value:"2,140",icon:Flame,color:"#F59E0B",sub:"kcal"},
            {label:"Stress",value:"Low",icon:Wind,color:"#22C55E",sub:"22/100"},
          ].map(({label,value,icon:Icon,color,sub}) => (
            <div key={label} className="bg-white rounded-2xl border border-[#E5E7EB] p-3 flex flex-col">
              <Icon size={13} style={{ color }} className="mb-1.5" />
              <p className="text-[13px] font-bold text-[#111827] leading-tight">{value}</p>
              <p className="text-[9px] text-[#9CA3AF] mt-0.5">{label}</p>
              {sub && <p className="text-[9px] font-medium mt-0.5" style={{ color }}>{sub}</p>}
            </div>
          ))}
        </div>

        {/* Sleep stages pie + chart */}
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-[#111827]">Sleep Analysis</p>
            <span className="text-xs text-[#9CA3AF]">7h 20m total</span>
          </div>
          <div className="flex items-center gap-4 mb-3">
            <div className="relative w-20 h-20 flex-shrink-0">
              <ResponsiveContainer width={80} height={80}>
                <RePieChart>
                  <Pie data={sleepStages} cx={35} cy={35} innerRadius={25} outerRadius={37} dataKey="value" strokeWidth={0}>
                    {sleepStages.map((s,i) => <Cell key={i} fill={s.color} />)}
                  </Pie>
                </RePieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-1.5">
              {sleepStages.map(s => (
                <div key={s.name} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor:s.color }} />
                  <div>
                    <p className="text-[9px] text-[#9CA3AF]">{s.name}</p>
                    <p className="text-[10px] font-semibold text-[#111827]">{s.value}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Sleep timeline bar */}
          <div className="flex items-end gap-1 h-8">
            {sleepData.map((s,i) => (
              <div key={i} className="flex-1 rounded-t-sm" style={{
                height: `${[0,25,50,75,100][s.stage-1] || 25}%`,
                backgroundColor: s.stage===4?"#2563EB":s.stage===3?"#60A5FA":s.stage===2?"#8B5CF6":"#F59E0B",
                opacity: 0.8
              }} />
            ))}
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-[9px] text-[#9CA3AF]">11 PM</span>
            <span className="text-[9px] text-[#9CA3AF]">6:20 AM</span>
          </div>
        </div>

        {/* Heart Rate */}
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-[#111827]">Heart Rate</p>
            <span className="text-xs text-[#EF4444] font-medium">52–80 bpm</span>
          </div>
          <ResponsiveContainer width="100%" height={90}>
            <AreaChart data={hrData} margin={{top:0,right:0,left:-30,bottom:0}}>
              <defs>
                <linearGradient id="hrGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="t" tick={{fontSize:9,fill:"#9CA3AF"}} axisLine={false} tickLine={false} />
              <YAxis domain={[45,90]} tick={{fontSize:9,fill:"#9CA3AF"}} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{borderRadius:10,border:"none",boxShadow:"0 4px 12px rgba(0,0,0,0.1)",fontSize:10}} />
              <Area type="monotone" dataKey="hr" stroke="#EF4444" strokeWidth={2} fill="url(#hrGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Water + Steps */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4">
            <div className="flex items-center gap-2 mb-3">
              <Droplets size={14} className="text-[#60A5FA]" />
              <p className="text-sm font-semibold text-[#111827]">Water</p>
            </div>
            <p className="text-[22px] font-bold text-[#111827]">1.8L</p>
            <p className="text-xs text-[#9CA3AF] mb-2">of 2.5L goal</p>
            <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-[#60A5FA]" style={{ width:"72%" }} />
            </div>
            <div className="flex gap-1 mt-3">
              {Array.from({length:8}).map((_,i) => (
                <div key={i} className={`flex-1 h-4 rounded-md ${i<5?"bg-[#DBEAFE]":"bg-[#F3F4F6]"}`} />
              ))}
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4">
            <div className="flex items-center gap-2 mb-3">
              <Navigation size={14} className="text-[#22C55E]" />
              <p className="text-sm font-semibold text-[#111827]">Steps</p>
            </div>
            <p className="text-[22px] font-bold text-[#111827]">8,420</p>
            <p className="text-xs text-[#9CA3AF] mb-2">of 10,000 goal</p>
            <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-[#22C55E]" style={{ width:"84%" }} />
            </div>
          </div>
        </div>

        {/* Weekly steps */}
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4 mb-4">
          <p className="text-sm font-semibold text-[#111827] mb-3">Weekly Steps</p>
          <ResponsiveContainer width="100%" height={90}>
            <ReBarChart data={weekSteps} margin={{top:0,right:0,left:-30,bottom:0}}>
              <XAxis dataKey="d" tick={{fontSize:10,fill:"#9CA3AF"}} axisLine={false} tickLine={false} />
              <YAxis tick={{fontSize:9,fill:"#9CA3AF"}} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{borderRadius:10,border:"none",boxShadow:"0 4px 12px rgba(0,0,0,0.1)",fontSize:10}} />
              <Bar dataKey="s" radius={[5,5,0,0]}>
                {weekSteps.map((_,i) => <Cell key={i} fill={i===3?"#22C55E":"#DCFCE7"} />)}
              </Bar>
            </ReBarChart>
          </ResponsiveContainer>
        </div>

        {/* Workout summary */}
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4 mb-4">
          <p className="text-sm font-semibold text-[#111827] mb-3">Today's Workout</p>
          <div className="flex items-center gap-3 bg-[#F0FDF4] rounded-xl p-3">
            <div className="w-10 h-10 rounded-xl bg-[#22C55E] flex items-center justify-center"><span className="text-white text-lg">🏃</span></div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-[#111827]">Morning Run</p>
              <p className="text-xs text-[#6B7280]">6.2 km · 38 min · 412 kcal</p>
            </div>
            <span className="text-xs font-medium text-[#22C55E] bg-[#DCFCE7] px-2 py-0.5 rounded-lg">Done</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── AI ASSISTANT ─────────────────────────────────────────────────────────────
function AIScreen() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role:"ai", text:"Good morning Zio! ☀️ Here's your Daily Briefing for Thursday, 6 August.", type:"briefing" },
  ]);
  const [tab, setTab] = useState<"chat"|"brief"|"coach">("brief");
  const chatEnd = useRef<HTMLDivElement>(null);

  const briefings = [
    { icon:"😴", label:"Sleep", value:"7h 20m · Deep sleep 28%", status:"good", color:"#8B5CF6" },
    { icon:"⚡", label:"Recovery", value:"91% — Excellent", status:"great", color:"#22C55E" },
    { icon:"🎯", label:"Focus window", value:"9 AM – 11 AM (peak)", status:"great", color:"#2563EB" },
    { icon:"📋", label:"Tasks today", value:"7 tasks · 2 high priority", status:"warn", color:"#F59E0B" },
    { icon:"🗓", label:"Calendar", value:"3 meetings · 4.5h free", status:"good", color:"#6B7280" },
    { icon:"🔥", label:"Goal progress", value:"82% of weekly goals done", status:"great", color:"#22C55E" },
  ];

  const insights = [
    { icon:Lightbulb, text:"You usually finish design work 40% faster before 11 AM.", color:"#2563EB" },
    { icon:MoonIcon, text:"You slept only 5h 40m on Tuesday. Consider postponing Deep Work sessions mid-week.", color:"#8B5CF6" },
    { icon:TrendingUp, text:"You have completed 82% of your weekly goals — on track for a strong finish.", color:"#22C55E" },
    { icon:Flame, text:"Your 21-day meditation streak is your longest ever. Keep going!", color:"#F59E0B" },
    { icon:Activity, text:"HRV trend is improving. Your body is adapting well to your training load.", color:"#EF4444" },
  ];

  const suggestions = ["Daily briefing","Weekly review","What should I focus on?","Optimize my schedule","How are my habits?","Plan my week"];

  const send = () => {
    if (!input.trim()) return;
    const q = input.trim();
    setInput("");
    setMessages(m => [...m, { role:"user", text:q, type:"text" }]);
    setTimeout(() => {
      setMessages(m => [...m, { role:"ai", text:`Based on your data: ${q.toLowerCase().includes("sleep")?"You slept 7h 20m with 28% deep sleep — above average. Your recovery score is 91%.":q.toLowerCase().includes("focus")?"Your peak focus window today is 9–11 AM based on your HRV and sleep quality. Block this time for Deep Work.":"I've analyzed your patterns and here's what I recommend — prioritize your top 3 tasks before noon while your energy is at its peak."} `, type:"text" }]);
      chatEnd.current?.scrollIntoView({ behavior:"smooth" });
    }, 800);
  };

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      <div className="px-5 pt-12 pb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#111827] flex items-center justify-center">
            <Brain size={18} className="text-[#2563EB]" />
          </div>
          <div>
            <h1 className="text-[18px] font-bold text-[#111827] leading-tight">Second Brain AI</h1>
            <p className="text-[10px] text-[#22C55E] font-medium">● Online · Learning from you</p>
          </div>
        </div>
        <button className="w-9 h-9 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center">
          <MoreHorizontal size={15} className="text-[#6B7280]" />
        </button>
      </div>

      {/* Tabs */}
      <div className="px-5 mb-3">
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-1 flex gap-1">
          {(["brief","chat","coach"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} className={`flex-1 h-9 rounded-xl text-sm font-medium capitalize ${tab===t?"bg-[#111827] text-white":"text-[#6B7280]"}`}>{t==="brief"?"Briefing":t==="chat"?"Chat":"Coach"}</button>
          ))}
        </div>
      </div>

      {/* BRIEFING TAB */}
      {tab === "brief" && (
        <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-24">
          <div className="bg-[#111827] rounded-3xl p-5 mb-4">
            <p className="text-[#6B7280] text-xs mb-1">Thursday, 6 August</p>
            <p className="text-white text-[20px] font-bold leading-tight">Good morning, Zio. ☀️</p>
            <p className="text-[#9CA3AF] text-sm mt-1">Here's everything you need to know.</p>
          </div>

          {briefings.map(b => (
            <div key={b.label} className="bg-white rounded-2xl border border-[#E5E7EB] px-4 py-3.5 flex items-center gap-3 mb-2">
              <span className="text-xl flex-shrink-0">{b.icon}</span>
              <div className="flex-1">
                <p className="text-xs text-[#9CA3AF]">{b.label}</p>
                <p className="text-sm font-semibold text-[#111827]">{b.value}</p>
              </div>
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: b.color }} />
            </div>
          ))}

          <div className="mt-4 mb-3">
            <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">AI Insights</p>
            {insights.map(({icon:Icon,text,color},i) => (
              <div key={i} className="flex items-start gap-3 mb-3 bg-white rounded-2xl border border-[#E5E7EB] px-4 py-3.5">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor:color+"15" }}>
                  <Icon size={14} style={{ color }} />
                </div>
                <p className="text-sm text-[#374151] leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CHAT TAB */}
      {tab === "chat" && (
        <div className="flex flex-col flex-1 min-h-0">
          <div className="flex-1 overflow-y-auto hide-scrollbar px-5 py-2">
            {messages.map((m,i) => (
              <div key={i} className={`mb-3 flex ${m.role==="user"?"justify-end":"justify-start"}`}>
                {m.role==="ai" && (
                  <div className="w-7 h-7 rounded-full bg-[#111827] flex items-center justify-center flex-shrink-0 mr-2 mt-1">
                    <Brain size={12} className="text-[#2563EB]" />
                  </div>
                )}
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${m.role==="user"?"bg-[#2563EB] text-white rounded-tr-md":"bg-white border border-[#E5E7EB] text-[#111827] rounded-tl-md"}`}>
                  <p className="text-sm leading-relaxed">{m.text}</p>
                </div>
              </div>
            ))}
            <div ref={chatEnd} />
          </div>

          {/* Suggestions */}
          <div className="px-5 mb-2">
            <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
              {suggestions.map(s => (
                <button key={s} onClick={() => { setInput(s); }} className="flex-shrink-0 px-3 h-8 rounded-xl bg-white border border-[#E5E7EB] text-xs text-[#374151] whitespace-nowrap">{s}</button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="px-5 pb-20">
            <div className="bg-white border border-[#E5E7EB] rounded-2xl flex items-center gap-3 px-4 py-3">
              <input value={input} onChange={e=>setInput(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&send()}
                placeholder="Ask your Second Brain…"
                className="flex-1 text-sm text-[#111827] placeholder-[#9CA3AF] outline-none bg-transparent" />
              <button onClick={send} className="w-8 h-8 rounded-xl bg-[#2563EB] flex items-center justify-center flex-shrink-0">
                <Send size={13} className="text-white" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COACH TAB */}
      {tab === "coach" && (
        <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-24">
          {[
            { icon:Brain, title:"AI Planner", desc:"Let AI build your perfect day based on your energy and goals.", color:"#2563EB", action:"Plan my day" },
            { icon:Flame, title:"Habit Coach", desc:"Personalized habit recommendations based on your streaks and patterns.", color:"#F59E0B", action:"Review habits" },
            { icon:FolderOpen, title:"Project Assistant", desc:"Analyze project health, blockers, and next best actions.", color:"#22C55E", action:"Review projects" },
            { icon:FileText, title:"Note Summary", desc:"Summarize, tag, and connect your notes automatically.", color:"#8B5CF6", action:"Summarize notes" },
            { icon:BarChart, title:"Weekly Review", desc:"Deep analysis of your week — wins, misses, and next steps.", color:"#EF4444", action:"Start review" },
            { icon:BookOpen, title:"Monthly Insights", desc:"Trends, growth patterns, and strategic recommendations.", color:"#6B7280", action:"View insights" },
          ].map(({icon:Icon,title,desc,color,action}) => (
            <div key={title} className="bg-white rounded-2xl border border-[#E5E7EB] p-5 mb-3 flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor:color+"15" }}>
                <Icon size={20} style={{ color }} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#111827]">{title}</p>
                <p className="text-xs text-[#6B7280] leading-relaxed mt-0.5 mb-2">{desc}</p>
                <button className="h-7 px-3 rounded-xl text-xs font-semibold" style={{ backgroundColor:color+"15", color }}>
                  {action}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── SMARTWATCH ───────────────────────────────────────────────────────────────
function WatchScreen({ onBack }: { onBack: () => void }) {
  const [connected, setConnected] = useState("apple");
  const watches = [
    { id:"apple", name:"Apple Watch Series 9", icon:"⌚", status:"connected", battery:78, lastSync:"2 min ago", color:"#111827" },
    { id:"samsung", name:"Samsung Galaxy Watch 6", icon:"🟡", status:"available", battery:null, lastSync:null, color:"#F59E0B" },
    { id:"garmin", name:"Garmin Forerunner 965", icon:"🟠", status:"available", battery:null, lastSync:null, color:"#F97316" },
    { id:"fitbit", name:"Fitbit Sense 2", icon:"🟢", status:"available", battery:null, lastSync:null, color:"#22C55E" },
    { id:"wear", name:"Wear OS (Generic)", icon:"🔵", status:"available", battery:null, lastSync:null, color:"#2563EB" },
  ];
  const syncData = [
    { icon:MoonIcon, label:"Sleep", value:"7h 20m", synced:true, color:"#8B5CF6" },
    { icon:Heart, label:"Heart Rate", value:"52–80 bpm", synced:true, color:"#EF4444" },
    { icon:Activity, label:"HRV", value:"62 ms", synced:true, color:"#2563EB" },
    { icon:Wind, label:"Stress", value:"Low · 22", synced:true, color:"#22C55E" },
    { icon:Navigation, label:"Steps", value:"8,420", synced:true, color:"#22C55E" },
    { icon:Zap, label:"Workouts", value:"1 session", synced:true, color:"#F59E0B" },
    { icon:Flame, label:"Calories", value:"2,140 kcal", synced:true, color:"#F59E0B" },
    { icon:Battery, label:"Activity Rings", value:"84% · 71% · 100%", synced:true, color:"#EF4444" },
  ];
  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      <div className="px-5 pt-12 pb-3 flex items-center gap-3">
        <button onClick={onBack} className="w-9 h-9 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center"><ChevronLeft size={17} /></button>
        <div className="flex-1">
          <h1 className="text-[20px] font-bold text-[#111827]">Smartwatch</h1>
          <p className="text-xs text-[#9CA3AF]">Manage wearable integrations</p>
        </div>
        <button className="w-9 h-9 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center">
          <RefreshCw size={14} className="text-[#6B7280]" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-10">
        {/* Active device */}
        <div className="bg-[#111827] rounded-3xl p-5 mb-5">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-3xl">⌚</div>
            <div className="flex-1">
              <p className="text-white font-bold text-base">Apple Watch Series 9</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] text-[#22C55E] bg-[#22C55E]/20 px-2 py-0.5 rounded-full font-medium">● Connected</span>
                <span className="text-[10px] text-[#9CA3AF]">Battery 78%</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between bg-white/5 rounded-2xl px-4 py-3">
            <div className="flex items-center gap-2">
              <Bluetooth size={13} className="text-[#60A5FA]" />
              <span className="text-[#9CA3AF] text-xs">Last synced: 2 min ago</span>
            </div>
            <button className="text-[#2563EB] text-xs font-semibold">Sync now</button>
          </div>
        </div>

        {/* Synced data */}
        <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">Synced Data</p>
        <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden mb-5">
          {syncData.map((d,i) => (
            <div key={d.label} className={`flex items-center gap-3 px-4 py-3 ${i<syncData.length-1?"border-b border-[#F9FAFB]":""}`}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor:d.color+"15" }}>
                <d.icon size={13} style={{ color:d.color }} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-[#111827]">{d.label}</p>
                <p className="text-xs text-[#9CA3AF]">{d.value}</p>
              </div>
              <div className="w-5 h-5 rounded-full bg-[#F0FDF4] flex items-center justify-center">
                <Check size={10} className="text-[#22C55E]" strokeWidth={3} />
              </div>
            </div>
          ))}
        </div>

        {/* Available devices */}
        <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">Available Devices</p>
        <div className="flex flex-col gap-2">
          {watches.filter(w=>w.id!=="apple").map(w => (
            <div key={w.id} className="bg-white rounded-2xl border border-[#E5E7EB] px-4 py-3.5 flex items-center gap-3">
              <span className="text-2xl">{w.icon}</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-[#111827]">{w.name}</p>
                <p className="text-xs text-[#9CA3AF]">Tap to pair</p>
              </div>
              <button className="h-8 px-3 rounded-xl bg-[#F3F4F6] text-xs font-medium text-[#374151]">Connect</button>
            </div>
          ))}
        </div>

        {/* Manual input option */}
        <div className="mt-4 bg-[#FFFBEB] rounded-2xl border border-[#FEF3C7] px-4 py-3.5">
          <p className="text-sm font-semibold text-[#92400E] mb-1">No wearable?</p>
          <p className="text-xs text-[#A16207] leading-relaxed">You can still log sleep, steps, and health metrics manually. Second Brain will use your inputs to generate insights.</p>
          <button className="mt-2 h-8 px-4 rounded-xl bg-[#F59E0B] text-white text-xs font-semibold">Manual Input</button>
        </div>
      </div>
    </div>
  );
}

// ─── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [prev, setPrev] = useState<Screen>("home");

  const nav = (s: Screen) => { setPrev(screen); setScreen(s); };
  const MAIN: Screen[] = ["home","calendar","tasks","health","ai"];
  const showNav = MAIN.includes(screen);

  const renderScreen = () => {
    switch (screen) {
      case "splash":          return <SplashScreen onDone={() => nav("onboarding")} />;
      case "onboarding":      return <OnboardingScreen onDone={() => nav("login")} />;
      case "login":           return <LoginScreen onDone={() => nav("home")} />;
      case "home":            return <HomeScreen onNav={nav} />;
      case "calendar":        return <CalendarScreen />;
      case "tasks":           return <TasksScreen />;
      case "projects":        return <ProjectsScreen onNav={nav} />;
      case "project-detail":  return <ProjectDetailScreen onBack={() => nav("projects")} />;
      case "notes":           return <NotesScreen />;
      case "goals":           return <GoalsScreen />;
      case "stats":           return <StatsScreen />;
      case "profile":         return <ProfileScreen onNav={nav} />;
      case "add":             return <AddScreen onClose={() => nav(prev)} />;
      case "search":          return <SearchScreen />;
      case "notifications":   return <NotificationsScreen />;
      case "health":          return <HealthScreen onNav={nav} />;
      case "ai":              return <AIScreen />;
      case "watch":           return <WatchScreen onBack={() => nav("profile")} />;
      default:                return <HomeScreen onNav={nav} />;
    }
  };

  const secondaryScreens: Screen[] = ["goals","stats","profile","search","notifications","add","projects","notes","watch"];
  const showSecondaryBack = secondaryScreens.includes(screen);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center" style={{ background:"linear-gradient(135deg,#0F172A 0%,#1E293B 50%,#0F172A 100%)", fontFamily:"'Inter',-apple-system,BlinkMacSystemFont,sans-serif" }}>
      {/* Phone */}
      <div className="relative w-[390px] h-[844px] bg-[#F8FAFC] overflow-hidden" style={{ borderRadius:48, boxShadow:"0 0 0 8px #0F172A, 0 0 0 10px #334155, 0 50px 100px rgba(0,0,0,0.7)" }}>
        {/* Status bar */}
        <div className="absolute top-0 left-0 right-0 h-12 flex items-center justify-between px-8 z-20 pointer-events-none">
          <span className="text-[12px] font-semibold text-[#111827]">9:41</span>
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5 items-end">
              {[3,4,5,5].map((h,i) => <div key={i} className="w-1 bg-[#111827] rounded-sm" style={{height:h}} />)}
            </div>
            <svg viewBox="0 0 15 11" width="15" height="11" fill="none">
              <path d="M7.5 2.5C9.5 2.5 11.2 3.3 12.4 4.6L14 3C12.3 1.1 10 0 7.5 0S2.7 1.1 1 3l1.6 1.6C3.8 3.3 5.5 2.5 7.5 2.5z" fill="#111827"/>
              <path d="M7.5 5.5C8.8 5.5 9.9 6 10.7 6.8L12.3 5.2C11.1 4 9.4 3.2 7.5 3.2S3.9 4 2.7 5.2l1.6 1.6C5.1 6 6.2 5.5 7.5 5.5z" fill="#111827"/>
              <circle cx="7.5" cy="9" r="2" fill="#111827"/>
            </svg>
            <svg viewBox="0 0 25 12" width="25" height="12" fill="none">
              <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="#111827" strokeOpacity="0.35"/>
              <rect x="2" y="2" width="17" height="8" rx="2" fill="#111827"/>
              <path d="M23 4v4a2 2 0 0 0 0-4z" fill="#111827" fillOpacity="0.4"/>
            </svg>
          </div>
        </div>

        <div className="absolute inset-0">{renderScreen()}</div>

        {showNav && (
          <div className="absolute bottom-0 left-0 right-0 z-30">
            <BottomNav active={screen} onNav={nav} onAdd={() => nav("add")} />
          </div>
        )}

        {showSecondaryBack && (
          <div className="absolute bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur border-t border-[#E5E7EB] px-5 py-3 pb-5">
            <button onClick={() => nav("home")} className="w-full h-11 rounded-2xl bg-[#F3F4F6] flex items-center justify-center gap-2 text-sm font-medium text-[#374151]">
              <Home size={15} /> Return to Home
            </button>
          </div>
        )}
      </div>

      {/* Screen navigator */}
      <div className="mt-6 flex gap-1.5 flex-wrap justify-center max-w-[420px] px-4">
        {([
          ["splash","Splash"],["onboarding","Board"],["login","Login"],
          ["home","Home"],["calendar","Calendar"],["tasks","Tasks"],
          ["health","Health"],["ai","AI"],["watch","Watch"],
          ["projects","Projects"],["notes","Notes"],["goals","Goals"],
          ["stats","Stats"],["profile","Profile"],["search","Search"],
          ["notifications","Alerts"],["add","Add"],
        ] as [Screen,string][]).map(([id,label]) => (
          <button key={id} onClick={() => nav(id)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${screen===id?"bg-white text-[#111827]":"bg-white/10 text-white/50 hover:bg-white/20 hover:text-white/80"}`}>
            {label}
          </button>
        ))}
      </div>

      <style>{`
        .hide-scrollbar { scrollbar-width:none; }
        .hide-scrollbar::-webkit-scrollbar { display:none; }
      `}</style>
    </div>
  );
}
