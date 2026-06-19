import { useState, useEffect, useRef, useCallback, memo } from "react";

// ─── GLOBAL STYLES ───────────────────────────────────────
const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800;900&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --navy:   #0f2044;
    --blue:   #2563eb;
    --mid:    #3b82f6;
    --sky:    #60a5fa;
    --indigo: #4f46e5;
    --bg:     #eef2fb;
    --surface:#ffffff;
    --border: #dde6f7;
    --text:   #0f172a;
    --sub:    #64748b;
    --muted:  #94a3b8;
    --green:  #16a34a;
    --amber:  #d97706;
    --red:    #dc2626;
    --purple: #7c3aed;
    --radius-xl: 24px;
    --radius-lg: 18px;
    --radius-md: 12px;
    --shadow-sm: 0 2px 8px rgba(37,99,235,0.07);
    --shadow-md: 0 6px 24px rgba(37,99,235,0.11);
    --shadow-lg: 0 16px 48px rgba(37,99,235,0.16);
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'DM Sans', system-ui, sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
  }

  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 99px; }

  /* ── Animations ── */
  @keyframes fadeUp    { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:translateY(0) } }
  @keyframes shimmer   { 0% { transform:translateX(-100%) } 100% { transform:translateX(200%) } }
  @keyframes spin-bar  { from { width: 0% } to { width: var(--bar-w) } }
  @keyframes pulse-dot { 0%,100% { opacity:1; transform:scale(1) } 50% { opacity:.5; transform:scale(.8) } }
  @keyframes bounce-in { 0% { transform:scale(0) } 70% { transform:scale(1.15) } 100% { transform:scale(1) } }
  @keyframes glow-ring { 0%,100% { box-shadow:0 0 0 0 rgba(37,99,235,.4) } 60% { box-shadow:0 0 0 8px rgba(37,99,235,0) } }
  @keyframes slide-up  { from { opacity:0; transform:translateY(8px) } to { opacity:1; transform:translateY(0) } }

  .fade-up   { animation: fadeUp .45s cubic-bezier(.22,1,.36,1) both; }
  .stagger-1 { animation-delay: .06s }
  .stagger-2 { animation-delay: .12s }
  .stagger-3 { animation-delay: .18s }
  .stagger-4 { animation-delay: .24s }
  .stagger-5 { animation-delay: .30s }

  /* ── Cards ── */
  .card {
    background: var(--surface);
    border-radius: var(--radius-xl);
    border: 1px solid var(--border);
    box-shadow: var(--shadow-sm);
    transition: box-shadow .25s, transform .25s;
  }
  .card:hover { box-shadow: var(--shadow-md); }

  /* ── Section headers ── */
  .section-tag {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: .65rem; font-weight: 700; letter-spacing: .1em;
    text-transform: uppercase; color: var(--blue);
    background: rgba(37,99,235,.08);
    padding: .22rem .7rem; border-radius: 99px;
    margin-bottom: .5rem;
  }

  /* ── Responsive grid ── */
  .top-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem;
  }
  @media (max-width: 640px) {
    .top-grid { grid-template-columns: 1fr; }
  }

  .rec-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
  }
  @media (max-width: 900px) {
    .rec-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 540px) {
    .rec-grid { grid-template-columns: 1fr; }
  }

  /* ── Nav ── */
  .nav-btn {
    flex: 1;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 3px; padding: .5rem .25rem .35rem;
    border: none; background: transparent; cursor: pointer;
    position: relative;
    -webkit-tap-highlight-color: transparent;
    outline: none;
    transition: transform .15s cubic-bezier(.34,1.56,.64,1);
  }
  .nav-btn:active { transform: scale(.88); }
  .nav-btn.active { transform: translateY(-2px) scale(1.05); }
  .nav-btn .label {
    font-size: .6rem; font-weight: 600;
    transition: color .2s; line-height: 1; white-space: nowrap;
  }
  .nav-btn.active .label { font-weight: 800; color: var(--blue); }
  .nav-btn:not(.active) .label { color: var(--muted); }
  .nav-btn.active svg { filter: drop-shadow(0 0 5px rgba(37,99,235,.45)); }
  .nav-btn .pill {
    position: absolute; top: 0; left: 50%; transform: translateX(-50%);
    height: 3px; border-radius: 0 0 4px 4px;
    background: linear-gradient(90deg,var(--sky),var(--blue));
    transition: width .3s cubic-bezier(.34,1.56,.64,1);
  }
`;

// ─── DATA ────────────────────────────────────────────────
const ROADMAPS = {
  "Frontend": [
    { title:"HTML & CSS",     status:"completed", dur:"4h",  desc:"Foundations & layout"      },
    { title:"JavaScript",     status:"completed", dur:"10h", desc:"ES6+, DOM, async patterns"  },
    { title:"React",          status:"current",   dur:"12h", desc:"Hooks, state, components"   },
    { title:"Advanced React", status:"locked",    dur:"8h",  desc:"Patterns & performance"     },
    { title:"System Design",  status:"locked",    dur:"6h",  desc:"Architecture at scale"      },
  ],
  "DSA": [
    { title:"Arrays",         status:"completed", dur:"5h",  desc:"Manipulation & search"      },
    { title:"Linked Lists",   status:"completed", dur:"4h",  desc:"Traversal & pointers"       },
    { title:"Trees",          status:"current",   dur:"10h", desc:"BFS, DFS, traversals"       },
    { title:"Graphs",         status:"locked",    dur:"12h", desc:"Advanced graph algorithms"  },
    { title:"DP",             status:"locked",    dur:"14h", desc:"Memoization & tabulation"   },
  ],
  "Backend": [
    { title:"Node.js",        status:"completed", dur:"6h",  desc:"Runtime & modules"          },
    { title:"REST APIs",      status:"current",   dur:"7h",  desc:"Express & middleware"       },
    { title:"Databases",      status:"locked",    dur:"9h",  desc:"SQL & NoSQL"                },
    { title:"Auth",           status:"locked",    dur:"5h",  desc:"JWT, OAuth, sessions"       },
    { title:"Deploy",         status:"locked",    dur:"4h",  desc:"Docker & CI/CD"             },
  ],
};

const TIMELINE = [
  { id:1,  type:"lesson",    title:"Binary Search",         tag:"DSA",    xp:50,  time:"2m ago",    date:"Today"      },
  { id:2,  type:"problem",   title:"Two Sum",               tag:"Arrays", xp:30,  time:"20m ago",   date:"Today"      },
  { id:3,  type:"quiz",      title:"Arrays Quiz — 90%",     tag:"Quiz",   xp:40,  time:"1h ago",    date:"Today"      },
  { id:4,  type:"milestone", title:"🔥 15-Day Streak!",     tag:"Streak", xp:100, time:"3h ago",    date:"Today"      },
  { id:5,  type:"lesson",    title:"System Design Intro",   tag:"Design", xp:20,  time:"Yesterday", date:"Yesterday"  },
  { id:6,  type:"problem",   title:"Valid Parentheses",     tag:"Stack",  xp:30,  time:"Yesterday", date:"Yesterday"  },
];

const TYPE_CFG = {
  lesson:    { icon:"📘", bg:"#eff6ff", border:"#bfdbfe", dot:"#3b82f6", badge:["#dbeafe","#1d4ed8"] },
  problem:   { icon:"💡", bg:"#f5f3ff", border:"#ddd6fe", dot:"#7c3aed", badge:["#ede9fe","#6d28d9"] },
  quiz:      { icon:"📝", bg:"#fffbeb", border:"#fde68a", dot:"#f59e0b", badge:["#fef3c7","#b45309"] },
  milestone: { icon:"🏆", bg:"#f0fdf4", border:"#bbf7d0", dot:"#22c55e", badge:["#dcfce7","#15803d"] },
};

const NEXT_ACTIONS = [
  { title:"Binary Search Trees", tag:"DSA",    progress:65, time:"15 min", icon:"🌲" },
  { title:"Dynamic Programming", tag:"Algo",   progress:30, time:"25 min", icon:"🧩" },
  { title:"System Design",       tag:"Design", progress:80, time:"10 min", icon:"🏗️" },
];

const RECOMMENDED = [
  { title:"Graph Problems",      icon:"🕸️", diff:"Hard",   dur:"2h 30m", topic:"DSA",     progress:0  },
  { title:"Dynamic Programming", icon:"🧩", diff:"Medium", dur:"3h 15m", topic:"Algo",    progress:20 },
  { title:"String Manipulation", icon:"🔤", diff:"Easy",   dur:"1h 45m", topic:"Strings", progress:45 },
];

const DIFF = { Hard:["#fef2f2","#dc2626"], Medium:["#fffbeb","#d97706"], Easy:["#f0fdf4","#16a34a"] };
const ACTIVITY = [3,7,2,9,5,8,6,4,9,7,5,8,4,7];
const DAYS     = ["M","T","W","T","F","S","S","M","T","W","T","F","S","T"];
const MOTIVATIONAL = ["You're on fire! 🔥","Amazing progress! 💪","One step closer! ⚡","Keep it up! 🚀","Goal smashed! 🏆"];

const BOT_RESPONSES = {
  "explain recursion":            "**Recursion** calls itself to solve smaller subproblems.\n\n• **Base case** — stops recursion\n• **Recursive case** — shrinks problem\n\n```js\nfunction fact(n){\n  if(n<=1) return 1;\n  return n*fact(n-1);\n}\n```\n\n💡 Think: Russian nesting dolls!",
  "graph practice problems":      "**5 Essential graph problems:**\n\n1. 🔵 Number of Islands\n2. 🟢 Clone Graph\n3. 🟡 Course Schedule\n4. 🔴 Word Ladder\n5. 🟣 Pacific Atlantic Flow\n\nStart with #1 and work up!",
  "how does binary search work?": "**Binary Search** — O(log n)\n\n```js\nfunction bSearch(arr, t){\n  let l=0, r=arr.length-1;\n  while(l<=r){\n    const m=(l+r)>>1;\n    if(arr[m]===t) return m;\n    arr[m]<t ? l=m+1 : r=m-1;\n  }\n  return -1;\n}\n```",
  "explain dynamic programming":  "**DP** = recursion + memoization.\n\n• **Top-down** — recursive + cache\n• **Bottom-up** — iterative table\n\n🎯 Look for *overlapping subproblems*!",
  "tips for system design":       "**System Design steps:**\n\n1. 📋 Clarify requirements\n2. 🔢 Capacity estimation\n3. 🏗️ Core components\n4. 🗄️ Database design\n5. ⚖️ Trade-offs (CAP theorem)",
};

// ─── HELPERS ─────────────────────────────────────────────
const useIsMobile = () => {
  const [mobile, setMobile] = useState(window.innerWidth < 640);
  useEffect(() => {
    const h = () => setMobile(window.innerWidth < 640);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return mobile;
};

const ProgressBar = memo(({ value, h = 8, color = "linear-gradient(90deg,#60a5fa,#2563eb)" }: { value: number; h?: number; color?: string }) => (
  <div style={{ background:"#e8f0fe", borderRadius:99, height:h, overflow:"hidden" }}>
    <div style={{ width:`${value}%`, height:"100%", background:color, borderRadius:99, transition:"width .7s cubic-bezier(.34,1.2,.64,1)" }}/>
  </div>
));

const Badge = memo(({ label, bg, color, size = "sm" }: { label: string; bg: string; color: string; size?: "sm" | "md" }) => (
  <span style={{ fontSize:size==="sm"?".6rem":".68rem", fontWeight:700, padding:size==="sm"?".15rem .5rem":".2rem .65rem", borderRadius:99, background:bg, color, flexShrink:0 }}>{label}</span>
));

const SectionHeader = memo(({ tag, title, sub, emoji }: { tag: string; title: string; sub?: string; emoji: string }) => (
  <div style={{ marginBottom:"1.25rem" }}>
    <div className="section-tag"><span>{emoji}</span>{tag}</div>
    <h2 style={{ fontSize:"1.2rem", fontWeight:800, color:"var(--navy)", lineHeight:1.2 }}>{title}</h2>
    {sub && <p style={{ color:"var(--sub)", fontSize:".8rem", marginTop:".25rem" }}>{sub}</p>}
  </div>
));

// ════════════════════════════════════════════════════════
//  1. DAILY GOAL CARD
// ════════════════════════════════════════════════════════
const DailyGoalCard = memo(({ goal = 5, initDone = 3 }: { goal?: number; initDone?: number }) => {
  const [done, setDone]         = useState<number>(initDone);
  const [animating, setAnim]    = useState<boolean>(false);
  const [message, setMessage]   = useState<string>("");
  const [showMsg, setShowMsg]   = useState<boolean>(false);
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const pct    = Math.min(Math.round((done / goal) * 100), 100);
  const isDone = done >= goal;

  const burst = useCallback(() => {
    setSparkles(Array.from({ length: 5 }, (_, i) => ({ id: Date.now() + i, x: 25 + Math.random() * 50, y: Math.random() * 70 })));
    setTimeout(() => setSparkles([]), 800);
  }, []);

  const handleAdd = useCallback(() => {
    if (done >= goal) return;
    const next = done + 1;
    setDone(next); setAnim(true); burst();
    setMessage(MOTIVATIONAL[Math.min(next - 1, MOTIVATIONAL.length - 1)]);
    setShowMsg(true);
    setTimeout(() => { setShowMsg(false); setAnim(false); }, 2200);
  }, [done, goal, burst]);

  return (
    <div className="card" style={{ padding:"1.5rem", position:"relative", overflow:"hidden", background: isDone ? "linear-gradient(135deg,#f0fdf4,#dcfce7)" : "white", borderColor: isDone ? "#bbf7d0" : "var(--border)" }}>
      {sparkles.map(s => (
        <div key={s.id} style={{ position:"absolute", left:`${s.x}%`, top:`${s.y}%`, width:7, height:7, borderRadius:"50%", background: isDone?"#22c55e":"#3b82f6", animation:"bounce-in .8s ease-out forwards", pointerEvents:"none" }}/>
      ))}

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"1.1rem" }}>
        <div>
          <div className="section-tag"><span>{isDone ? "🏆" : "🎯"}</span>Daily Goal</div>
          <h3 style={{ fontSize:"1.05rem", fontWeight:800, color:"var(--navy)" }}>Solve {goal} problems</h3>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontSize:"2.8rem", fontWeight:900, lineHeight:1, background: isDone ? "linear-gradient(135deg,#16a34a,#22c55e)" : "linear-gradient(135deg,#2563eb,#3b82f6)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", transform: animating ? "scale(1.15)" : "scale(1)", transition:"transform .2s cubic-bezier(.34,1.56,.64,1)" }}>
            {done}<span style={{ fontSize:"1.3rem", opacity:.45 }}>/{goal}</span>
          </div>
          <p style={{ fontSize:".65rem", color:"var(--muted)", fontWeight:600, marginTop:".15rem" }}>solved today</p>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ marginBottom:".9rem" }}>
        <div style={{ display:"flex", justifyContent:"space-between", fontSize:".7rem", color:"var(--sub)", marginBottom:".4rem" }}>
          <span style={{ fontWeight:600 }}>Progress</span>
          <span style={{ fontWeight:800, color: isDone ? "#16a34a" : "var(--blue)" }}>{pct}%</span>
        </div>
        <div style={{ background: isDone ? "#dcfce7" : "#e8f0fe", borderRadius:99, height:12, overflow:"hidden", position:"relative" }}>
          <div style={{ width:`${pct}%`, height:"100%", borderRadius:99, background: isDone ? "linear-gradient(90deg,#4ade80,#16a34a)" : "linear-gradient(90deg,#60a5fa,#2563eb)", transition:"width .7s cubic-bezier(.34,1.2,.64,1)", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", inset:0, background:"linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent)", animation:"shimmer 1.8s infinite" }}/>
          </div>
        </div>
        {/* Step dots */}
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:".45rem" }}>
          {Array.from({ length: goal }, (_, i) => (
            <div key={i} style={{ width:10, height:10, borderRadius:"50%", background: i < done ? (isDone ? "linear-gradient(135deg,#16a34a,#22c55e)" : "linear-gradient(135deg,#2563eb,#3b82f6)") : "#e8f0fe", transition:"background .35s ease", boxShadow: i < done ? (isDone ? "0 2px 6px rgba(22,163,74,.4)" : "0 2px 6px rgba(37,99,235,.4)") : "none" }}/>
          ))}
        </div>
      </div>

      {/* Motivation message */}
      <div style={{ overflow:"hidden", maxHeight: showMsg ? 48 : 0, opacity: showMsg ? 1 : 0, marginBottom: showMsg ? ".75rem" : 0, transition:"all .35s ease" }}>
        <div style={{ background: isDone ? "#dcfce7" : "#eff6ff", border:`1px solid ${isDone?"#bbf7d0":"#bfdbfe"}`, borderRadius:10, padding:".5rem .8rem", display:"flex", alignItems:"center", gap:".4rem" }}>
          <span>✨</span><p style={{ fontSize:".78rem", fontWeight:700, color: isDone ? "#15803d" : "#1d4ed8", margin:0 }}>{message}</p>
        </div>
      </div>

      <div style={{ display:"flex", gap:".6rem" }}>
        <button onClick={handleAdd} disabled={isDone} style={{ flex:1, padding:".65rem", background: isDone ? "#f1f5f9" : "linear-gradient(90deg,#2563eb,#1d4ed8)", color: isDone ? "#94a3b8" : "white", border:"none", borderRadius:"var(--radius-md)", fontWeight:700, fontSize:".82rem", cursor: isDone ? "not-allowed" : "pointer", fontFamily:"inherit", boxShadow: isDone ? "none" : "0 4px 12px rgba(37,99,235,.35)", transition:"all .2s" }}>
          {isDone ? "✓ Goal Complete!" : "▶ Log Problem"}
        </button>
        <button onClick={() => setDone(0)} style={{ padding:".65rem .9rem", background:"transparent", color:"var(--muted)", border:"1px solid var(--border)", borderRadius:"var(--radius-md)", fontWeight:600, fontSize:".78rem", cursor:"pointer", fontFamily:"inherit" }}>↺</button>
      </div>
    </div>
  );
});

// ════════════════════════════════════════════════════════
//  2. WEEKLY ACTIVITY CHART
// ════════════════════════════════════════════════════════
const WeeklyActivityChart = memo(() => {
  const [period, setPeriod] = useState("Week");
  const max = Math.max(...ACTIVITY);

  return (
    <div className="card" style={{ padding:"1.5rem" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"1.1rem" }}>
        <div>
          <div className="section-tag"><span>📊</span>Activity</div>
          <h3 style={{ fontSize:"1.05rem", fontWeight:800, color:"var(--navy)" }}>Weekly Activity</h3>
        </div>
        <div style={{ display:"flex", gap:".35rem" }}>
          {["Week","Month"].map((p) => (
            <button key={p} onClick={() => setPeriod(p)} style={{ padding:".3rem .7rem", borderRadius:8, border:"none", background: period===p ? "linear-gradient(90deg,#2563eb,#1d4ed8)" : "#f0f6ff", color: period===p ? "white" : "var(--sub)", fontSize:".68rem", fontWeight:700, cursor:"pointer", fontFamily:"inherit", transition:"all .2s" }}>{p}</button>
          ))}
        </div>
      </div>

      {/* Summary pills */}
      <div style={{ display:"flex", gap:".6rem", marginBottom:"1.1rem", flexWrap:"wrap" }}>
        {[["🔥","47h","this week","#fef3c7","#92400e"],["⭐","2,840","XP earned","#dcfce7","#15803d"],["✅","24","problems","#dbeafe","#1e3a8a"]].map(([ic,v,l,bg,c])=>(
          <div key={l} style={{ flex:"1 1 80px", background:bg, borderRadius:12, padding:".5rem .8rem", display:"flex", alignItems:"center", gap:".5rem" }}>
            <span style={{ fontSize:"1rem" }}>{ic}</span>
            <div><p style={{ fontWeight:900, color:c, fontSize:".95rem", lineHeight:1, margin:0 }}>{v}</p><p style={{ fontSize:".58rem", color:c, opacity:.75, fontWeight:600, margin:0 }}>{l}</p></div>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <div style={{ display:"flex", alignItems:"flex-end", gap:6, height:90 }}>
        {ACTIVITY.map((val, i) => {
          const isHighlight = i >= ACTIVITY.length - 2;
          const h = Math.round((val / max) * 80);
          return (
            <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:5 }}>
              <div style={{ width:"100%", height:`${h}px`, borderRadius:"5px 5px 0 0", background: isHighlight ? "linear-gradient(180deg,#60a5fa,#2563eb)" : "#dbeafe", transition:"height .5s ease", position:"relative", overflow:"hidden" }}>
                {isHighlight && <div style={{ position:"absolute", inset:0, background:"linear-gradient(90deg,transparent,rgba(255,255,255,.2),transparent)", animation:"shimmer 2s infinite" }}/>}
              </div>
              <span style={{ fontSize:".54rem", color: isHighlight ? "var(--blue)" : "var(--muted)", fontWeight: isHighlight ? 700 : 500 }}>{DAYS[i]}</span>
            </div>
          );
        })}
      </div>

      <p style={{ fontSize:".65rem", color:"var(--muted)", marginTop:".7rem", textAlign:"center", fontWeight:500 }}>Hours of focused learning</p>
    </div>
  );
});

// ════════════════════════════════════════════════════════
//  3. LEARNING ROADMAP
// ════════════════════════════════════════════════════════
const LearningRoadmap = memo(() => {
  const [active, setActive]   = useState<"Frontend" | "DSA" | "Backend">("DSA");
  const [vertical, setVert]   = useState<boolean>(false);
  const isMobile = useIsMobile();
  const steps = ROADMAPS[active];
  const done  = steps.filter((s: any) => s.status === "completed").length;
  const pct   = Math.round((done / steps.length) * 100);

  const effectiveVert = isMobile || vertical;

  const NODE = {
    completed: { bg:"linear-gradient(135deg,#16a34a,#22c55e)", ring:"#22c55e", shadow:"rgba(22,163,74,.4)" },
    current:   { bg:"linear-gradient(135deg,#2563eb,#1d4ed8)", ring:"#3b82f6", shadow:"rgba(37,99,235,.45)", pulse:true },
    locked:    { bg:"#f1f5f9",                                  ring:"#e2e8f0", shadow:"none" },
  } as const;

  return (
    <div className="card" style={{ padding:"1.75rem" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:".8rem", marginBottom:"1.25rem" }}>
        <div>
          <div className="section-tag"><span>🗺️</span>Roadmap</div>
          <h2 style={{ fontSize:"1.2rem", fontWeight:800, color:"var(--navy)" }}>Learning Path</h2>
          <p style={{ color:"var(--sub)", fontSize:".78rem", marginTop:".2rem" }}>{done} of {steps.length} steps complete</p>
        </div>
        <div style={{ display:"flex", gap:".5rem", alignItems:"center", flexWrap:"wrap" }}>
          {Object.keys(ROADMAPS).map((r: string) => (
            <button key={r} onClick={() => setActive(r as "Frontend" | "DSA" | "Backend")} style={{ padding:".4rem 1rem", borderRadius:10, border:"none", cursor:"pointer", fontWeight:700, fontSize:".75rem", background: active===r ? "linear-gradient(90deg,#2563eb,#1d4ed8)" : "white", color: active===r ? "white" : "var(--sub)", boxShadow: active===r ? "0 3px 10px rgba(37,99,235,.3)" : "var(--shadow-sm)", borderColor: active===r ? "none" : "1px solid var(--border)", transition:"all .2s", fontFamily:"inherit" }}>{r}</button>
          ))}
          <button onClick={() => setVert(!vertical)} style={{ padding:".4rem .75rem", borderRadius:10, border:"1px solid var(--border)", background:"#f8faff", cursor:"pointer", fontSize:".75rem", color:"var(--blue)", fontWeight:700, fontFamily:"inherit" }}>
            {effectiveVert ? "⇔" : "⇕"}
          </button>
        </div>
      </div>

      {/* Overall progress */}
      <div style={{ background:"#f8faff", borderRadius:14, padding:".75rem 1rem", marginBottom:"1.5rem", border:"1px solid var(--border)" }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:".35rem" }}>
          <span style={{ fontSize:".7rem", fontWeight:600, color:"var(--sub)" }}>Path Progress</span>
          <span style={{ fontSize:".7rem", fontWeight:900, color:"var(--blue)" }}>{pct}%</span>
        </div>
        <ProgressBar value={pct} h={10} color={pct===100 ? "linear-gradient(90deg,#4ade80,#16a34a)" : "linear-gradient(90deg,#60a5fa,#2563eb)"}/>
      </div>

      {/* Steps */}
      {effectiveVert ? (
        <div style={{ display:"flex", flexDirection:"column" }}>
          {steps.map((step: any, i: number) => {
            const isC=step.status==="completed", isCu=step.status==="current", isL=step.status==="locked";
            const n = NODE[step.status as keyof typeof NODE];
            const isLast = i === steps.length - 1;
            return (
              <div key={i} style={{ display:"flex", gap:".9rem", animation:`fadeUp .4s ${i*.07}s both` }}>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", flexShrink:0 }}>
                  <div style={{ width:44, height:44, borderRadius:"50%", background:n.bg, border:`2.5px solid ${n.ring}`, display:"flex", alignItems:"center", justifyContent:"center", zIndex:2, boxShadow:`0 4px 14px ${n.shadow}`, animation: isCu ? "glow-ring 2s infinite" : "none", flexShrink:0 }}>
                    {isC && <span style={{ color:"white", fontWeight:900, fontSize:"1.1rem" }}>✓</span>}
                    {isCu && <span style={{ color:"white", fontSize:".9rem" }}>▶</span>}
                    {isL  && <span style={{ fontSize:".9rem", color:"#94a3b8" }}>🔒</span>}
                  </div>
                  {!isLast && <div style={{ width:2, flex:1, minHeight:28, margin:"3px 0", background: isC ? "linear-gradient(180deg,#22c55e,#86efac)" : "linear-gradient(180deg,#e2e8f0,#e2e8f0)", borderRadius:99 }}/>}
                </div>
                <div style={{ flex:1, paddingBottom: isLast ? 0 : ".9rem" }}>
                  <div style={{ borderRadius:"var(--radius-lg)", padding:".85rem 1.1rem", background: isCu ? "linear-gradient(135deg,#eff6ff,#dbeafe)" : isC ? "#f0fdf4" : "#fafcff", border:`1.5px solid ${isCu?"#93c5fd":isC?"#bbf7d0":"#e8f0fe"}`, opacity: isL ? .6 : 1, boxShadow: isCu ? "0 4px 16px rgba(37,99,235,.12)" : "none" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:".5rem", marginBottom:".2rem" }}>
                      <p style={{ fontWeight:800, fontSize:".9rem", color: isL ? "var(--muted)" : "var(--text)", margin:0 }}>{step.title}</p>
                      <span style={{ fontSize:".58rem", fontWeight:700, padding:".14rem .5rem", borderRadius:99, background: isC?"#dcfce7":isCu?"#dbeafe":"#f1f5f9", color: isC?"#15803d":isCu?"#1d4ed8":"#94a3b8", whiteSpace:"nowrap", flexShrink:0 }}>
                        {isC ? "✓ Done" : isCu ? "▶ Active" : "🔒 Locked"}
                      </span>
                    </div>
                    <p style={{ fontSize:".72rem", color:"var(--sub)", margin:"0 0 .25rem" }}>{step.desc}</p>
                    <p style={{ fontSize:".65rem", color:"var(--muted)", margin:0 }}>⏱ {step.dur}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{ display:"flex", alignItems:"flex-start", gap:".5rem", overflowX:"auto", paddingBottom:".5rem" }}>
          {steps.map((step: any, i: number) => {
            const isC=step.status==="completed", isCu=step.status==="current", isL=step.status==="locked";
            const n = NODE[step.status as keyof typeof NODE];
            return (
              <div key={i} style={{ display:"flex", flexDirection:"column", alignItems:"center", flex:1, minWidth:110, position:"relative" }}>
                {i > 0 && <div style={{ position:"absolute", top:21, right:"50%", width:"100%", height:3, background: steps[i-1].status==="completed" ? "#22c55e" : "#e2e8f0", zIndex:0 }}/>}
                <div style={{ width:44, height:44, borderRadius:"50%", background:n.bg, border:`2.5px solid ${n.ring}`, display:"flex", alignItems:"center", justifyContent:"center", zIndex:2, boxShadow:`0 4px 14px ${n.shadow}`, animation: isCu ? "glow-ring 2s infinite" : "none" }}>
                  {isC && <span style={{ color:"white", fontWeight:900, fontSize:"1.1rem" }}>✓</span>}
                  {isCu && <span style={{ color:"white", fontSize:".9rem" }}>▶</span>}
                  {isL  && <span style={{ fontSize:".9rem", color:"#94a3b8" }}>🔒</span>}
                </div>
                <div style={{ textAlign:"center", padding:".65rem .5rem", borderRadius:12, width:"100%", marginTop:".5rem", background: isCu ? "linear-gradient(135deg,#eff6ff,#dbeafe)" : isC ? "#f0fdf4" : "#fafcff", border:`1px solid ${isCu?"#93c5fd":isC?"#bbf7d0":"#e8f0fe"}`, opacity: isL ? .6 : 1 }}>
                  <p style={{ fontWeight:800, fontSize:".75rem", color: isL?"var(--muted)":"var(--text)", margin:"0 0 .2rem" }}>{step.title}</p>
                  <p style={{ fontSize:".62rem", color:"var(--sub)", margin:0 }}>⏱ {step.dur}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Legend */}
      <div style={{ display:"flex", gap:".9rem", marginTop:"1.2rem", padding:".65rem 1rem", background:"#f8faff", borderRadius:12, border:"1px solid var(--border)", flexWrap:"wrap" }}>
        {[["✓","#22c55e","#dcfce7","Completed"],["▶","#1d4ed8","#dbeafe","Active"],["🔒","#94a3b8","#f1f5f9","Locked"]].map(([ic,c,bg,l])=>(
          <div key={l} style={{ display:"flex", alignItems:"center", gap:".35rem" }}>
            <div style={{ width:20, height:20, borderRadius:"50%", background:bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:".6rem", color:c }}>{ic}</div>
            <span style={{ fontSize:".7rem", color:"var(--sub)", fontWeight:600 }}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
});

// ════════════════════════════════════════════════════════
//  4. RECENT ACTIVITY FEED
// ════════════════════════════════════════════════════════
const RecentActivityFeed = memo(() => {
  const [filter, setFilter]     = useState<string>("All");
  const [expanded, setExpanded] = useState<number | null>(null);
  const filters = ["All","lesson","problem","quiz","milestone"];
  const filtered = filter === "All" ? TIMELINE : TIMELINE.filter((e: any) => e.type === filter);
  const totalXP  = TIMELINE.reduce((s: number, e: any) => s + e.xp, 0);

  return (
    <div className="card" style={{ padding:"1.75rem" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:".8rem", marginBottom:"1.25rem" }}>
        <div>
          <div className="section-tag"><span>⚡</span>Activity</div>
          <h2 style={{ fontSize:"1.2rem", fontWeight:800, color:"var(--navy)" }}>Recent Activity</h2>
          <p style={{ color:"var(--sub)", fontSize:".78rem", marginTop:".2rem" }}>{TIMELINE.length} events tracked</p>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:".5rem", background:"linear-gradient(135deg,#fef3c7,#fde68a)", border:"1px solid #fbbf24", borderRadius:12, padding:".5rem .9rem" }}>
          <span>⭐</span>
          <div><p style={{ fontWeight:900, color:"#92400e", fontSize:".95rem", margin:0, lineHeight:1 }}>+{totalXP}</p><p style={{ color:"#b45309", fontSize:".58rem", fontWeight:600, margin:0 }}>Total XP</p></div>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display:"flex", gap:".4rem", marginBottom:"1.2rem", flexWrap:"wrap" }}>
        {filters.map((f: string) => {
          const cfg = TYPE_CFG[f as keyof typeof TYPE_CFG];
          const count = f==="All" ? TIMELINE.length : TIMELINE.filter((e: any)=>e.type===f).length;
          const on = filter === f;
          return (
            <button key={f} onClick={() => setFilter(f)} style={{ display:"flex", alignItems:"center", gap:".3rem", padding:".32rem .8rem", borderRadius:9, border:"none", cursor:"pointer", fontWeight:700, fontSize:".72rem", background: on ? (cfg ? `radial-gradient(circle at 30% 50%,${cfg.dot}dd,${cfg.dot})` : "linear-gradient(90deg,#2563eb,#1d4ed8)") : "#f0f6ff", color: on?"white":"var(--sub)", boxShadow: on?"0 3px 10px rgba(37,99,235,.25)":"none", transition:"all .2s", fontFamily:"inherit" }}>
              {cfg && <span style={{ fontSize:".78rem" }}>{cfg.icon}</span>}
              <span style={{ textTransform:"capitalize" }}>{f}</span>
              <span style={{ opacity:.75, fontSize:".65rem" }}>({count})</span>
            </button>
          );
        })}
      </div>

      {/* Feed */}
      <div style={{ maxHeight:380, overflowY:"auto", paddingRight:4 }}>
        {filtered.map((ev: any, idx: number) => {
          const cfg = TYPE_CFG[ev.type as keyof typeof TYPE_CFG];
          const isOpen = expanded === ev.id;
          const isLast = idx === filtered.length - 1;
          return (
            <div key={ev.id} style={{ display:"flex", gap:".75rem", marginBottom: isLast?0:0, animation:`fadeUp .35s ${idx*.06}s both` }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", flexShrink:0, width:40 }}>
                <button onClick={() => setExpanded(isOpen ? null : ev.id)} style={{ width:38, height:38, borderRadius:"50%", border:"none", background:`linear-gradient(135deg,${cfg.dot},${cfg.dot}bb)`, fontSize:".9rem", cursor:"pointer", zIndex:2, boxShadow: isOpen ? `0 0 0 4px ${cfg.border}` : "0 2px 6px rgba(0,0,0,.1)", transform: isOpen?"scale(1.1)":"scale(1)", transition:"all .25s cubic-bezier(.34,1.56,.64,1)", display:"flex", alignItems:"center", justifyContent:"center" }}>{cfg.icon}</button>
                {!isLast && <div style={{ width:2, flex:1, minHeight:12, margin:"3px 0 3px", background:`linear-gradient(180deg,${cfg.dot}55,#e8f0fe)`, borderRadius:99 }}/>}
              </div>
              <div style={{ flex:1, marginBottom: isLast?0:".65rem" }}>
                <div onClick={() => setExpanded(isOpen ? null : ev.id)} style={{ borderRadius:"var(--radius-lg)", padding:".8rem 1rem", background: isOpen ? cfg.bg : "#fafcff", border:`1.5px solid ${isOpen?cfg.border:"#f0f4ff"}`, cursor:"pointer", transition:"all .25s ease" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:".5rem", marginBottom:".3rem" }}>
                    <p style={{ fontWeight:700, color:"var(--text)", fontSize:".87rem", margin:0, flex:1 }}>{ev.title}</p>
                    <span style={{ background:"linear-gradient(135deg,#fef3c7,#fde68a)", border:"1px solid #fbbf24", borderRadius:8, padding:".15rem .5rem", fontSize:".65rem", fontWeight:800, color:"#92400e", whiteSpace:"nowrap", flexShrink:0 }}>⭐ +{ev.xp}</span>
                  </div>
                  <div style={{ display:"flex", gap:".35rem", alignItems:"center", flexWrap:"wrap" }}>
                    <Badge label={ev.type} bg={cfg.badge[0]} color={cfg.badge[1]}/>
                    <Badge label={ev.tag}  bg="#f0f6ff"       color="var(--blue)"/>
                    <span style={{ fontSize:".62rem", color:"var(--muted)", marginLeft:"auto" }}>🕐 {ev.time}</span>
                  </div>
                  <div style={{ overflow:"hidden", maxHeight: isOpen?"80px":"0", opacity: isOpen?1:0, transition:"all .3s ease", marginTop: isOpen?".65rem":0 }}>
                    <div style={{ display:"flex", gap:".5rem" }}>
                      <button style={{ flex:1, padding:".42rem", background:`linear-gradient(90deg,${cfg.dot},${cfg.dot}cc)`, color:"white", border:"none", borderRadius:9, fontSize:".7rem", fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>Review →</button>
                      <button style={{ padding:".42rem .7rem", background:"#f0f6ff", color:"var(--blue)", border:"1px solid var(--border)", borderRadius:9, fontSize:".7rem", fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>Share</button>
                    </div>
                  </div>
                  {!isOpen && <p style={{ fontSize:".58rem", color:"#cbd5e1", margin:".3rem 0 0", textAlign:"right" }}>tap ↓</p>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});

// ════════════════════════════════════════════════════════
//  5. NEXT LEARNING ACTION
// ════════════════════════════════════════════════════════
const NextLearningAction = memo(() => {
  const [active, setActive] = useState(0);
  const item = NEXT_ACTIONS[active];

  return (
    <div className="card" style={{ padding:"1.75rem" }}>
      <div style={{ marginBottom:"1.25rem" }}>
        <div className="section-tag"><span>🚀</span>Up Next</div>
        <h2 style={{ fontSize:"1.2rem", fontWeight:800, color:"var(--navy)" }}>Next Learning Action</h2>
        <p style={{ color:"var(--sub)", fontSize:".78rem", marginTop:".2rem" }}>Continue where you left off</p>
      </div>

      {/* Selector tabs */}
      <div style={{ display:"flex", gap:".5rem", marginBottom:"1.25rem", flexWrap:"wrap" }}>
        {NEXT_ACTIONS.map((n, i) => (
          <button key={i} onClick={() => setActive(i)} style={{ padding:".38rem 1rem", borderRadius:10, background: active===i ? "linear-gradient(90deg,#2563eb,#1d4ed8)" : "white", color: active===i ? "white" : "var(--sub)", fontWeight:700, fontSize:".73rem", cursor:"pointer", fontFamily:"inherit", border: active===i ? "none" : "1px solid var(--border)", boxShadow: active===i ? "0 3px 10px rgba(37,99,235,.3)" : "var(--shadow-sm)", transition:"all .2s" }}>
            {n.icon} {n.tag}
          </button>
        ))}
      </div>

      {/* Main card */}
      <div style={{ background:"linear-gradient(135deg,#eff6ff,#dbeafe)", border:"1.5px solid #93c5fd", borderRadius:20, padding:"1.5rem", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-30, right:-30, width:120, height:120, borderRadius:"50%", background:"rgba(37,99,235,.06)" }}/>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:".8rem", marginBottom:"1.1rem" }}>
          <div style={{ display:"flex", gap:".8rem", alignItems:"center" }}>
            <div style={{ width:56, height:56, borderRadius:16, background:"linear-gradient(135deg,#2563eb,#1d4ed8)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.6rem", boxShadow:"0 8px 20px rgba(37,99,235,.4)", flexShrink:0 }}>{item.icon}</div>
            <div>
              <p style={{ fontWeight:900, fontSize:"1.1rem", color:"var(--navy)", margin:"0 0 .25rem" }}>{item.title}</p>
              <div style={{ display:"flex", gap:".4rem", alignItems:"center" }}>
                <Badge label={item.tag}  bg="#dbeafe"  color="#1d4ed8"/>
                <span style={{ fontSize:".7rem", color:"var(--sub)" }}>⏱ {item.time}</span>
              </div>
            </div>
          </div>
          <div style={{ textAlign:"right" }}>
            <p style={{ fontWeight:900, fontSize:"1.8rem", color:"var(--blue)", lineHeight:1, margin:0 }}>{item.progress}%</p>
            <p style={{ fontSize:".62rem", color:"var(--sub)", fontWeight:600, margin:".1rem 0 0" }}>complete</p>
          </div>
        </div>

        <div style={{ marginBottom:"1rem" }}>
          <ProgressBar value={item.progress} h={10}/>
        </div>

        <div style={{ display:"flex", gap:".6rem" }}>
          <button style={{ flex:1, padding:".75rem", background:"linear-gradient(90deg,#2563eb,#1d4ed8)", color:"white", border:"none", borderRadius:12, fontWeight:800, fontSize:".88rem", cursor:"pointer", fontFamily:"inherit", boxShadow:"0 6px 18px rgba(37,99,235,.4)", letterSpacing:".01em" }}>
            ▶ Start Learning
          </button>
          <button style={{ padding:".75rem 1rem", background:"white", color:"var(--blue)", border:"1.5px solid #93c5fd", borderRadius:12, fontWeight:700, fontSize:".78rem", cursor:"pointer", fontFamily:"inherit" }}>
            Preview
          </button>
        </div>
      </div>

      {/* Mini list of other actions */}
      <div style={{ marginTop:"1rem", display:"flex", flexDirection:"column", gap:".5rem" }}>
        {NEXT_ACTIONS.filter((_, i) => i !== active).map((n, i) => (
          <button key={i} onClick={() => setActive(NEXT_ACTIONS.indexOf(n))} style={{ display:"flex", alignItems:"center", gap:".8rem", padding:".75rem 1rem", borderRadius:14, border:"1px solid var(--border)", background:"#fafcff", cursor:"pointer", transition:"all .2s", fontFamily:"inherit", textAlign:"left" }}
            onMouseEnter={e=>{ e.currentTarget.style.background="#eff6ff"; e.currentTarget.style.borderColor="#93c5fd"; }}
            onMouseLeave={e=>{ e.currentTarget.style.background="#fafcff"; e.currentTarget.style.borderColor="var(--border)"; }}
          >
            <span style={{ fontSize:"1.2rem" }}>{n.icon}</span>
            <div style={{ flex:1, minWidth:0 }}>
              <p style={{ fontWeight:700, color:"var(--text)", fontSize:".83rem", margin:0, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{n.title}</p>
              <p style={{ fontSize:".65rem", color:"var(--sub)", margin:0 }}>⏱ {n.time} · {n.progress}% done</p>
            </div>
            <div style={{ width:60, flexShrink:0 }}><ProgressBar value={n.progress} h={6}/></div>
          </button>
        ))}
      </div>
    </div>
  );
});

// ════════════════════════════════════════════════════════
//  6. RECOMMENDED CARDS
// ════════════════════════════════════════════════════════
const RecommendedCards = memo(() => {
  return (
    <div className="card" style={{ padding:"1.75rem" }}>
      <SectionHeader tag="For You" emoji="✨" title="Recommended Courses" sub="Curated based on your progress and weak areas"/>
      <div className="rec-grid">
        {RECOMMENDED.map((r, i) => {
          const [dbg, dcol] = DIFF[r.diff as keyof typeof DIFF] || [];
          return (
            <div key={i} className="fade-up" style={{ animationDelay:`${i*.08}s`, borderRadius:20, overflow:"hidden", border:"1px solid var(--border)", background:"white", cursor:"pointer", transition:"transform .25s, box-shadow .25s" }}
              onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="var(--shadow-lg)"; }}
              onMouseLeave={e=>{ e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}
            >
              {/* Top accent */}
              <div style={{ height:6, background:`linear-gradient(90deg,${dcol},${dcol}99)` }}/>
              <div style={{ padding:"1.2rem" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:".9rem" }}>
                  <div style={{ width:52, height:52, borderRadius:14, background:"linear-gradient(135deg,#eff6ff,#dbeafe)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.5rem", border:"1px solid #dbeafe" }}>{r.icon}</div>
                  <Badge label={r.diff} bg={dbg} color={dcol}/>
                </div>
                <h3 style={{ fontWeight:800, color:"var(--navy)", fontSize:".95rem", margin:"0 0 .25rem" }}>{r.title}</h3>
                <p style={{ fontSize:".72rem", color:"var(--sub)", margin:"0 0 .75rem" }}>Topic: {r.topic} · ⏱ {r.dur}</p>
                {r.progress > 0 && (
                  <div style={{ marginBottom:".65rem" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:".65rem", color:"var(--sub)", marginBottom:".3rem" }}>
                      <span>Progress</span><span style={{ fontWeight:700, color:"var(--blue)" }}>{r.progress}%</span>
                    </div>
                    <ProgressBar value={r.progress}/>
                  </div>
                )}
                <button style={{ width:"100%", padding:".55rem", background:"linear-gradient(90deg,#2563eb,#1d4ed8)", color:"white", border:"none", borderRadius:10, fontWeight:700, fontSize:".78rem", cursor:"pointer", fontFamily:"inherit" }}>
                  {r.progress > 0 ? "▶ Continue" : "→ Start"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});

// ════════════════════════════════════════════════════════
//  AI TUTOR WIDGET (floating)
// ════════════════════════════════════════════════════════
const AiTutorWidget = memo(({ forceOpen, onClose }: { forceOpen?: boolean; onClose?: () => void }) => {
  const [open, setOpen]         = useState<boolean>(false);
  const [input, setInput]       = useState<string>("");
  const [typing, setTyping]     = useState<boolean>(false);
  const [unread, setUnread]     = useState<number>(1);
  const [messages, setMessages] = useState<Array<{ id: number; role: string; text: string; time: Date }>>([
    { id:1, role:"bot", text:"Hi! I'm your **Chitti Babu** 🎓\n\nAsk me about DSA, algorithms, system design, and more.\n\nWhat would you like to learn today?", time:new Date() }
  ]);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef  = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => { if (forceOpen) { setOpen(true); setUnread(0); } }, [forceOpen]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages, typing]);
  useEffect(() => { if (open) { setTimeout(() => inputRef.current?.focus(), 120); setUnread(0); } }, [open]);

  const getBotReply = useCallback((text: string) => {
    const key = text.toLowerCase().trim();
    for (const [k, v] of Object.entries(BOT_RESPONSES)) {
      if (key.includes(k) || k.includes(key.split(" ").slice(0, 2).join(" "))) return v;
    }
    return `Great question about **"${text}"**! 🤔\n\nI'd recommend:\n1. 📖 Review the core concept first\n2. 🧩 Solve 2–3 easy problems\n3. 📈 Gradually increase difficulty\n\nWant specific practice problems?`;
  }, []);

  const send = useCallback((text: string) => {
    const msg = text.trim();
    if (!msg) return;
    setMessages(p => [...p, { id:Date.now(), role:"user", text:msg, time:new Date() }]);
    setInput(""); setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(p => [...p, { id:Date.now()+1, role:"bot", text:getBotReply(msg), time:new Date() }]);
    }, 1100 + Math.random() * 600);
  }, [getBotReply]);

  const handleKey = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }, [send, input]);

  const inlineFmt = (text: string) => text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((p: string, i: number) => {
    if (p.startsWith("**")) return <strong key={i} style={{ color:"var(--navy)" }}>{p.replace(/\*\*/g,"")}</strong>;
    if (p.startsWith("`"))  return <code key={i} style={{ background:"#eff6ff", color:"#1d4ed8", padding:".04rem .28rem", borderRadius:4, fontSize:".76rem", fontFamily:"'DM Mono',monospace" }}>{p.replace(/`/g,"")}</code>;
    return p;
  });

  const renderText = (raw: string) => raw.split("\n").map((line: string, i: number) => {
    if (line.startsWith("```")) return null;
    if (/^[•\-]|^\d+\./.test(line)) { const c = line.replace(/^[•\-\*]\s*|^\d+\.\s*/,""); return <div key={i} style={{ display:"flex", gap:".35rem", marginBottom:".1rem" }}><span style={{ color:"var(--blue)", flexShrink:0 }}>•</span><span>{inlineFmt(c)}</span></div>; }
    if (line.startsWith("**") && line.endsWith("**")) return <p key={i} style={{ fontWeight:800, color:"var(--navy)", margin:".35rem 0 .1rem", fontSize:".8rem" }}>{line.replace(/\*\*/g,"")}</p>;
    if (line === "") return <div key={i} style={{ height:".28rem" }}/>;
    if (line.startsWith("  ")) return <code key={i} style={{ display:"block", background:"#0f172a", color:"#7dd3fc", padding:".12rem .5rem", borderRadius:4, fontSize:".7rem", fontFamily:"'DM Mono',monospace", margin:".1rem 0" }}>{line.trim()}</code>;
    return <p key={i} style={{ margin:".1rem 0", lineHeight:1.55 }}>{inlineFmt(line)}</p>;
  });

  const fmt = (d: Date) => d.toLocaleTimeString([], { hour:"2-digit", minute:"2-digit" });
  const isOpen = open || forceOpen;

  return (
    <>
      {/* Trigger button */}
      <div style={{ position:"fixed", bottom:"5.5rem", right:"1.25rem", zIndex:1000 }}>
        {!isOpen && unread > 0 && <div style={{ position:"absolute", top:-5, right:-5, width:18, height:18, borderRadius:"50%", background:"#dc2626", color:"white", fontSize:".58rem", fontWeight:900, display:"flex", alignItems:"center", justifyContent:"center", zIndex:2, boxShadow:"0 2px 6px rgba(220,38,38,.5)", animation:"bounce-in .4s" }}>{unread}</div>}
        {!isOpen && <div style={{ position:"absolute", inset:-5, borderRadius:"50%", background:"rgba(37,99,235,.2)", animation:"glow-ring 2s infinite", zIndex:0 }}/>}
        <button onClick={() => { setOpen(o => !o); if (forceOpen && onClose) onClose(); }} style={{ width:54, height:54, borderRadius:"50%", border:"none", cursor:"pointer", position:"relative", zIndex:1, background: isOpen ? "linear-gradient(135deg,#dc2626,#b91c1c)" : "linear-gradient(135deg,#2563eb,#1d4ed8)", boxShadow: isOpen ? "0 8px 24px rgba(220,38,38,.45)" : "0 8px 24px rgba(37,99,235,.45)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.35rem", transform: isOpen ? "rotate(180deg)" : "rotate(0)", transition:"all .35s cubic-bezier(.34,1.56,.64,1)" }}>
          {isOpen ? "✕" : "🤖"}
        </button>
      </div>

      {/* Panel */}
      <div style={{ position:"fixed", bottom:"9.2rem", right:"1.25rem", zIndex:999, width:"min(380px,calc(100vw - 2rem))", height:"min(520px,calc(100vh - 10rem))", background:"white", borderRadius:24, boxShadow:"0 24px 80px rgba(15,32,68,.18)", border:"1px solid var(--border)", display:"flex", flexDirection:"column", overflow:"hidden", opacity: isOpen?1:0, transform: isOpen?"translateY(0) scale(1)":"translateY(20px) scale(.94)", pointerEvents: isOpen?"auto":"none", transition:"all .35s cubic-bezier(.34,1.56,.64,1)", transformOrigin:"bottom right" }}>
        {/* Header */}
        <div style={{ background:"linear-gradient(135deg,var(--navy),#1d4ed8,#3b82f6)", padding:".9rem 1.1rem", flexShrink:0 }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <div style={{ display:"flex", alignItems:"center", gap:".6rem" }}>
              <div style={{ position:"relative" }}>
                <div style={{ width:38, height:38, borderRadius:"50%", background:"rgba(255,255,255,.18)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.15rem", border:"2px solid rgba(255,255,255,.3)" }}>🤖</div>
                <div style={{ position:"absolute", bottom:1, right:1, width:10, height:10, borderRadius:"50%", background:"#22c55e", border:"2px solid white" }}/>
              </div>
              <div>
                <p style={{ fontWeight:800, color:"white", fontSize:".88rem", margin:0 }}>Chitti Babu</p>
                <p style={{ color:"rgba(255,255,255,.7)", fontSize:".62rem", margin:0 }}>{typing ? "● Typing…" : "● Online"}</p>
              </div>
            </div>
            <div style={{ display:"flex", gap:".3rem" }}>
              <button onClick={() => setMessages(m=>[m[0]])} style={{ width:30, height:30, borderRadius:"50%", background:"rgba(255,255,255,.15)", border:"none", color:"white", fontSize:".8rem", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>🗑️</button>
              <button onClick={() => { setOpen(false); if (onClose) onClose(); }} style={{ width:30, height:30, borderRadius:"50%", background:"rgba(255,255,255,.15)", border:"none", color:"white", fontSize:".9rem", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>✕</button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex:1, overflowY:"auto", padding:".85rem", display:"flex", flexDirection:"column", gap:".6rem", background:"#f8faff" }}>
          {messages.map(msg => {
            const isBot = msg.role === "bot";
            return (
              <div key={msg.id} style={{ display:"flex", flexDirection: isBot?"row":"row-reverse", alignItems:"flex-end", gap:".4rem", animation:"slide-up .3s ease" }}>
                {isBot && <div style={{ width:26, height:26, borderRadius:"50%", background:"linear-gradient(135deg,#2563eb,#1d4ed8)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:".82rem", flexShrink:0 }}>🤖</div>}
                <div style={{ maxWidth:"80%", display:"flex", flexDirection:"column", alignItems: isBot?"flex-start":"flex-end", gap:".12rem" }}>
                  <div style={{ padding:".65rem .9rem", borderRadius: isBot?"16px 16px 16px 4px":"16px 16px 4px 16px", background: isBot?"white":"linear-gradient(135deg,#2563eb,#1d4ed8)", color: isBot?"#334155":"white", fontSize:".78rem", lineHeight:1.55, boxShadow: isBot?"0 2px 10px rgba(37,99,235,.08)":"0 4px 14px rgba(37,99,235,.35)", border: isBot?"1px solid var(--border)":"none" }}>
                    {isBot ? renderText(msg.text) : <p style={{ margin:0 }}>{msg.text}</p>}
                  </div>
                  <span style={{ fontSize:".56rem", color:"var(--muted)" }}>{fmt(msg.time)}</span>
                </div>
              </div>
            );
          })}
          {typing && (
            <div style={{ display:"flex", alignItems:"flex-end", gap:".4rem" }}>
              <div style={{ width:26, height:26, borderRadius:"50%", background:"linear-gradient(135deg,#2563eb,#1d4ed8)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:".82rem" }}>🤖</div>
              <div style={{ background:"white", border:"1px solid var(--border)", borderRadius:"16px 16px 16px 4px", padding:".65rem .9rem", display:"flex", gap:".25rem", alignItems:"center" }}>
                {[0,1,2].map(i => <div key={i} style={{ width:6, height:6, borderRadius:"50%", background:"var(--blue)", animation:`pulse-dot 1.2s ${i*.2}s infinite` }}/>)}
              </div>
            </div>
          )}
          <div ref={bottomRef}/>
        </div>

        {/* Quick prompts */}
        <div style={{ padding:".45rem .85rem .2rem", borderTop:"1px solid #f0f4ff", background:"white", flexShrink:0 }}>
          <p style={{ fontSize:".56rem", fontWeight:700, color:"var(--muted)", textTransform:"uppercase", letterSpacing:".08em", margin:"0 0 .38rem" }}>Quick prompts</p>
          <div style={{ display:"flex", gap:".35rem", overflowX:"auto", paddingBottom:".25rem", scrollbarWidth:"none" }}>
            {[{l:"Explain recursion",ic:"🔄"},{l:"Graph problems",ic:"🕸️"},{l:"Binary search",ic:"🔍"},{l:"Dynamic programming",ic:"🧩"}].map((q,i)=>(
              <button key={i} onClick={()=>send(q.l)} style={{ display:"flex", alignItems:"center", gap:".25rem", whiteSpace:"nowrap", padding:".3rem .65rem", borderRadius:20, border:"1.5px solid var(--border)", background:"#f0f6ff", color:"#1d4ed8", fontSize:".67rem", fontWeight:600, cursor:"pointer", flexShrink:0, fontFamily:"inherit" }}>
                <span>{q.ic}</span>{q.l}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div style={{ padding:".55rem .85rem .8rem", background:"white", flexShrink:0 }}>
          <div style={{ display:"flex", gap:".4rem", alignItems:"flex-end", background:"#f0f6ff", borderRadius:14, padding:".5rem .5rem .5rem .9rem", border:"1.5px solid var(--border)" }}>
            <textarea ref={inputRef} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={handleKey} placeholder="Ask me anything…" rows={1} style={{ flex:1, border:"none", background:"transparent", outline:"none", resize:"none", fontSize:".82rem", color:"var(--text)", fontFamily:"inherit", lineHeight:1.5, maxHeight:80, overflowY:"auto" }} onInput={e=>{ const target = e.target as HTMLTextAreaElement; target.style.height="auto"; target.style.height=Math.min(target.scrollHeight,80)+"px"; }}/>
            <button onClick={()=>send(input)} disabled={!input.trim()||typing} style={{ width:34, height:34, borderRadius:10, border:"none", cursor:input.trim()&&!typing?"pointer":"not-allowed", background:input.trim()&&!typing?"linear-gradient(135deg,#2563eb,#1d4ed8)":"#e2e8f0", color:input.trim()&&!typing?"white":"#94a3b8", display:"flex", alignItems:"center", justifyContent:"center", fontSize:".95rem", flexShrink:0, transition:"all .2s" }}>➤</button>
          </div>
        </div>
      </div>
    </>
  );
});

// ════════════════════════════════════════════════════════
//  7. FOOTER NAVIGATION
// ════════════════════════════════════════════════════════
const FooterNavigation = memo(({ activeSection, onNavigate, onAiTutor }: { activeSection: string; onNavigate: (id: string) => void; onAiTutor: () => void }) => {
  const items = [
    {
      id: "roadmap", label: "Roadmap",
      icon: (active: boolean) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active?"var(--blue)":"var(--muted)"} strokeWidth={active?2.5:2} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/>
          <line x1="12" y1="7" x2="5" y2="17"/><line x1="12" y1="7" x2="19" y2="17"/>
        </svg>
      ),
    },
    {
      id: "practice", label: "Practice",
      icon: (active: boolean) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active?"var(--blue)":"var(--muted)"} strokeWidth={active?2.5:2} strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
        </svg>
      ),
    },
    {
      id: "ai-tutor", label: "AI Tutor",
      icon: (active: boolean) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active?"var(--blue)":"var(--muted)"} strokeWidth={active?2.5:2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a7 7 0 017 7c0 2.5-1.3 4.7-3.3 6L15 21H9l-.7-6A7 7 0 0112 2z"/>
          <line x1="9" y1="21" x2="15" y2="21"/><line x1="9" y1="17" x2="15" y2="17"/>
        </svg>
      ),
    },
    {
      id: "profile", label: "Profile",
      icon: (active: boolean) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active?"var(--blue)":"var(--muted)"} strokeWidth={active?2.5:2} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
        </svg>
      ),
    },
  ];

  const handleClick = useCallback((id: string) => {
    if (id === "ai-tutor") { onAiTutor(); return; }
    onNavigate(id);
  }, [onNavigate, onAiTutor]);

  return (
    <nav role="navigation" aria-label="Footer navigation" style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:998, background:"rgba(255,255,255,0.94)", backdropFilter:"blur(20px)", WebkitBackdropFilter:"blur(20px)", borderTop:"1px solid rgba(221,230,247,.9)", boxShadow:"0 -4px 24px rgba(15,32,68,.09)", display:"flex", alignItems:"stretch", paddingBottom:"env(safe-area-inset-bottom,0px)", height:64 }}>
      {/* Shimmer top line */}
      <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background:"linear-gradient(90deg,transparent,rgba(96,165,250,.55) 30%,rgba(37,99,235,.65) 50%,rgba(96,165,250,.55) 70%,transparent)" }}/>

      {items.map(item => {
        const active = activeSection === item.id;
        return (
          <button key={item.id} onClick={() => handleClick(item.id)} className={`nav-btn ${active ? "active" : ""}`} aria-label={item.label} aria-current={active ? "page" : undefined}>
            <div className="pill" style={{ width: active ? 28 : 0 }}/>
            <div style={{ position:"relative" }}>
              {active && <div style={{ position:"absolute", inset:-8, borderRadius:"50%", background:"radial-gradient(circle,rgba(37,99,235,.16) 0%,transparent 70%)", animation:"glow-ring 2.4s infinite" }}/>}
              <div style={{ position:"relative", zIndex:1 }}>{item.icon(active)}</div>
            </div>
            <span className="label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
});

// ════════════════════════════════════════════════════════
//  PROFILE PANEL (slide-over)
// ════════════════════════════════════════════════════════
const ProfilePanel = memo(({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const skills = [
    { name:"Problem Solving", pct:78, color:"#2563eb" },
    { name:"Data Structures",  pct:65, color:"#7c3aed" },
    { name:"Algorithms",       pct:54, color:"#d97706" },
    { name:"System Design",    pct:35, color:"#16a34a" },
    { name:"Dynamic Programming", pct:20, color:"#dc2626" },
  ];
  const badges = [
    { icon:"🔥", label:"15-Day Streak", bg:"#fef3c7", border:"#fbbf24", c:"#92400e" },
    { icon:"⚡", label:"Speed Solver",  bg:"#ede9fe", border:"#a78bfa", c:"#5b21b6" },
    { icon:"🏆", label:"Top 10%",       bg:"#dcfce7", border:"#4ade80", c:"#166534" },
    { icon:"🎯", label:"100% Quiz",     bg:"#dbeafe", border:"#60a5fa", c:"#1e3a8a" },
    { icon:"💡", label:"50 Problems",   bg:"#fef9c3", border:"#facc15", c:"#713f12" },
    { icon:"🧩", label:"DP Master",     bg:"#fce7f3", border:"#f472b6", c:"#831843" },
  ];

  return (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(15,32,68,.35)", zIndex:1010, opacity: open?1:0, pointerEvents: open?"auto":"none", transition:"opacity .3s ease" }}/>
      {/* Panel */}
      <div style={{ position:"fixed", top:0, right:0, bottom:0, width:"min(380px,100vw)", background:"white", zIndex:1020, boxShadow:"-8px 0 40px rgba(15,32,68,.18)", transform: open?"translateX(0)":"translateX(100%)", transition:"transform .35s cubic-bezier(.34,1,.64,1)", overflowY:"auto", display:"flex", flexDirection:"column" }}>
        {/* Hero */}
        <div style={{ background:"linear-gradient(135deg,#0f2044,#1d4ed8,#3b82f6)", padding:"2rem 1.5rem 1.5rem", position:"relative", overflow:"hidden", flexShrink:0 }}>
          <div style={{ position:"absolute", top:-40, right:-40, width:160, height:160, borderRadius:"50%", background:"rgba(255,255,255,.06)" }}/>
          <button onClick={onClose} style={{ position:"absolute", top:"1rem", right:"1rem", width:32, height:32, borderRadius:"50%", background:"rgba(255,255,255,.15)", border:"none", color:"white", fontSize:"1rem", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>✕</button>
          <div style={{ display:"flex", alignItems:"center", gap:"1.1rem", position:"relative", zIndex:1, marginBottom:"1.1rem" }}>
            <div style={{ width:70, height:70, borderRadius:"50%", background:"linear-gradient(135deg,#60a5fa,#a78bfa)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.8rem", border:"3px solid rgba(255,255,255,.3)", boxShadow:"0 8px 24px rgba(0,0,0,.2)", flexShrink:0 }}>👤</div>
            <div>
              <h2 style={{ color:"white", fontWeight:900, fontSize:"1.3rem", margin:"0 0 .2rem" }}>Alex Johnson</h2>
              <p style={{ color:"rgba(255,255,255,.7)", fontSize:".78rem", margin:0 }}>SDE Learner · Joined Jan 2024</p>
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:".6rem", position:"relative", zIndex:1 }}>
            {[["2,840","XP Earned","⭐"],["12","Journeys","🗺️"],["24","Assessments","📋"],["15","Day Streak","🔥"]].map(([v,l,ic])=>(
              <div key={l} style={{ background:"rgba(255,255,255,.14)", borderRadius:12, padding:".65rem .9rem", border:"1px solid rgba(255,255,255,.2)", display:"flex", alignItems:"center", gap:".6rem" }}>
                <span style={{ fontSize:"1.2rem" }}>{ic}</span>
                <div><p style={{ color:"white", fontWeight:900, fontSize:"1.1rem", margin:0, lineHeight:1 }}>{v}</p><p style={{ color:"rgba(255,255,255,.65)", fontSize:".6rem", margin:".1rem 0 0" }}>{l}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding:"1.5rem", flex:1 }}>
          {/* Skills */}
          <h3 style={{ fontSize:".95rem", fontWeight:800, color:"var(--navy)", margin:"0 0 1.1rem", display:"flex", alignItems:"center", gap:".5rem" }}>📊 Skill Breakdown</h3>
          {skills.map((s, i) => (
            <div key={s.name} style={{ marginBottom: i<skills.length-1?".9rem":0 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:".3rem" }}>
                <span style={{ fontSize:".8rem", fontWeight:600, color:"var(--text)" }}>{s.name}</span>
                <span style={{ fontSize:".8rem", fontWeight:800, color:s.color }}>{s.pct}%</span>
              </div>
              <ProgressBar value={s.pct} color={s.color}/>
            </div>
          ))}

          {/* Badges */}
          <h3 style={{ fontSize:".95rem", fontWeight:800, color:"var(--navy)", margin:"1.5rem 0 1rem", display:"flex", alignItems:"center", gap:".5rem" }}>🏅 Achievements</h3>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:".6rem" }}>
            {badges.map(b => (
              <div key={b.label} style={{ background:b.bg, border:`1px solid ${b.border}`, borderRadius:12, padding:".8rem", display:"flex", alignItems:"center", gap:".55rem" }}>
                <span style={{ fontSize:"1.2rem" }}>{b.icon}</span>
                <span style={{ fontSize:".72rem", fontWeight:700, color:b.c, lineHeight:1.3 }}>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
});

// ════════════════════════════════════════════════════════
//  STAT CARDS ROW (top summary)
// ════════════════════════════════════════════════════════
const StatCards = memo(() => {
  const stats = [
    { label:"Journeys",   value:12,        icon:"✓",  bg:"linear-gradient(135deg,#2563eb,#1d4ed8)", s:"rgba(37,99,235,.35)"  },
    { label:"In Progress",value:5,         icon:"⏱", bg:"linear-gradient(135deg,#60a5fa,#2563eb)", s:"rgba(96,165,250,.35)" },
    { label:"Assessments",value:24,        icon:"🎯", bg:"linear-gradient(135deg,#1d4ed8,#4f46e5)", s:"rgba(79,70,229,.35)"  },
    { label:"Streak",     value:"15 days", icon:"🔥", bg:"linear-gradient(135deg,#4f46e5,#0f2044)", s:"rgba(15,32,68,.35)"   },
  ];
  return (
    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))", gap:"1rem", marginBottom:"1.5rem" }}>
      {stats.map((s, i) => (
        <div key={i} className="fade-up" style={{ animationDelay:`${i*.07}s`, borderRadius:20, padding:"1.3rem 1.1rem", background:s.bg, color:"white", boxShadow:`0 6px 20px ${s.s}`, position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:-16, right:-16, width:65, height:65, background:"rgba(255,255,255,.08)", borderRadius:"50%" }}/>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:".7rem" }}>
            <p style={{ fontSize:".7rem", opacity:.9, fontWeight:600, margin:0 }}>{s.label}</p>
            <div style={{ width:30, height:30, background:"rgba(255,255,255,.18)", borderRadius:9, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1rem" }}>{s.icon}</div>
          </div>
          <p style={{ fontSize:"2rem", fontWeight:900, margin:0, lineHeight:1 }}>{s.value}</p>
        </div>
      ))}
    </div>
  );
});

// ════════════════════════════════════════════════════════
//  ROOT APP — DASHBOARD
// ════════════════════════════════════════════════════════
export default function App() {
  const [activeNav,      setActiveNav]      = useState("roadmap");
  const [aiTutorOpen,    setAiTutorOpen]    = useState(false);
  const [profileOpen,    setProfileOpen]    = useState(false);

  // Section refs for scrollIntoView
  const refs = {
    roadmap:         useRef<HTMLDivElement | null>(null),
    practice:        useRef<HTMLDivElement | null>(null),
    "recent-activity": useRef<HTMLDivElement | null>(null),
    "next-action":   useRef<HTMLDivElement | null>(null),
    recommended:     useRef<HTMLDivElement | null>(null),
  };

  const scrollTo = useCallback((id: string) => {
    const el = refs[id as keyof typeof refs]?.current;
    if (el) {
      const offset = 16;
      const top = (el as HTMLElement).getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior:"smooth" });
    }
  }, []);

  const handleNavigate = useCallback((id: string) => {
    if (id === "profile") {
      setProfileOpen(true);
      setActiveNav("profile");
      return;
    }
    setActiveNav(id);
    // Map nav id → section ref
    const map: Record<string, string> = { roadmap:"roadmap", practice:"recommended" };
    scrollTo(map[id] || id);
  }, [scrollTo]);

  const handleAiTutor = useCallback(() => {
    setAiTutorOpen(o => !o);
    setActiveNav("ai-tutor");
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const sectionMap = [
      { id:"roadmap",          ref:refs.roadmap          },
      { id:"practice",         ref:refs["recent-activity"]},
      { id:"recommended",      ref:refs.recommended      },
    ];
    const handler = () => {
      const scrollY = window.scrollY + 120;
      for (let i = sectionMap.length - 1; i >= 0; i--) {
        const el = sectionMap[i].ref?.current;
        if (el && el.offsetTop <= scrollY) {
          setActiveNav(sectionMap[i].id === "recommended" ? "practice" : sectionMap[i].id);
          return;
        }
      }
    };
    window.addEventListener("scroll", handler, { passive:true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <style>{GLOBAL_STYLES}</style>

      <div style={{ maxWidth:960, margin:"0 auto", padding:"1.5rem 1.25rem 88px", minHeight:"100vh" }}>

        {/* Welcome banner */}
        <div className="fade-up" style={{ marginBottom:"1.5rem" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:".8rem" }}>
            <div>
              <p style={{ fontSize:".65rem", fontWeight:700, color:"var(--blue)", letterSpacing:".14em", textTransform:"uppercase", marginBottom:".3rem" }}>Dashboard</p>
              <h1 style={{ fontSize:"1.9rem", fontWeight:900, color:"var(--navy)", lineHeight:1.15 }}>Welcome Back, Alex! 👋</h1>
              <p style={{ color:"var(--sub)", fontSize:".85rem", marginTop:".3rem" }}>You're on a 15-day streak. Keep going!</p>
            </div>
            <button style={{ padding:".65rem 1.4rem", background:"linear-gradient(90deg,#2563eb,#1d4ed8)", color:"white", border:"none", borderRadius:12, fontWeight:700, fontSize:".82rem", cursor:"pointer", fontFamily:"inherit", boxShadow:"0 4px 14px rgba(37,99,235,.4)", whiteSpace:"nowrap" }}>
              + New Journey
            </button>
          </div>
        </div>

        {/* Stat cards */}
        <StatCards/>

        {/* ── TOP CONTAINER: Daily Goal + Weekly Activity side by side ── */}
        <section style={{ marginBottom:"1.5rem" }}>
          <div className="top-grid">
            <div className="fade-up stagger-1"><DailyGoalCard goal={5} initDone={3}/></div>
            <div className="fade-up stagger-2"><WeeklyActivityChart/></div>
          </div>
        </section>

        {/* ── LEARNING ROADMAP ── */}
        <section ref={refs.roadmap} id="learning-roadmap" style={{ marginBottom:"1.5rem" }}>
          <div className="fade-up stagger-2">
            <LearningRoadmap/>
          </div>
        </section>

        {/* ── RECENT ACTIVITY ── */}
        <section ref={refs["recent-activity"]} id="recent-activity" style={{ marginBottom:"1.5rem" }}>
          <div className="fade-up stagger-3">
            <RecentActivityFeed/>
          </div>
        </section>

        {/* ── NEXT LEARNING ACTION ── */}
        <section ref={refs["next-action"]} id="next-action" style={{ marginBottom:"1.5rem" }}>
          <div className="fade-up stagger-4">
            <NextLearningAction/>
          </div>
        </section>

        {/* ── RECOMMENDED FOR YOU ── */}
        <section ref={refs.recommended} id="recommended" style={{ marginBottom:"1.5rem" }}>
          <div className="fade-up stagger-5">
            <RecommendedCards/>
          </div>
        </section>

      </div>

      {/* Footer nav */}
      <FooterNavigation
        activeSection={activeNav}
        onNavigate={handleNavigate}
        onAiTutor={handleAiTutor}
      />

      {/* AI Tutor floating widget */}
      <AiTutorWidget
        forceOpen={aiTutorOpen}
        onClose={() => { setAiTutorOpen(false); setActiveNav("roadmap"); }}
      />

      {/* Profile slide-over panel */}
      <ProfilePanel
        open={profileOpen}
        onClose={() => { setProfileOpen(false); setActiveNav("roadmap"); }}
      />
    </>
  );
}