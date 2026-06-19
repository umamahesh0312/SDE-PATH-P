import { useState, useRef } from "react";

const QUICK_ACTIONS = [
  { icon: "🧠", label: "Explain a concept", prompt: "Explain a core SDE concept to me" },
  { icon: "💡", label: "Give me a hint", prompt: "Give me a coding hint for my current problem" },
  { icon: "📋", label: "Summarize a topic", prompt: "Summarize Dynamic Programming for me" },
  { icon: "🗺️", label: "Plan my day", prompt: "Help me plan my study session for today" },
];

const getResponse = (msg: string) =>
  `Great question about "${msg}"! Let me think through this with you. This is a fundamental concept in software engineering — here's how I'd break it down step by step with examples and best practices...`;

export default function AITutorLive() {
  const [phase, setPhase] = useState("idle");
  const [displayedResponse, setDisplayedResponse] = useState("");
  const [history, setHistory] = useState<{q: string, a: string}[]>([]);
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [inputText, setInputText] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const typingRef = useRef<number | null>(null);

  const typeOut = (text: string, onDone?: () => void) => {
    let i = 0;
    setDisplayedResponse("");
    if (typingRef.current) clearInterval(typingRef.current);
    typingRef.current = setInterval(() => {
      i++;
      setDisplayedResponse(text.slice(0, i));
      if (i >= text.length) { 
        if (typingRef.current) clearInterval(typingRef.current); 
        onDone?.(); 
      }
    }, 16);
  };

  const triggerResponse = (prompt: string) => {
    setPhase("thinking");
    setDisplayedResponse("");
    setTimeout(() => {
      const res = getResponse(prompt);
      setPhase("speaking");
      typeOut(res, () => {
        setHistory((prev) => [...prev, { q: prompt, a: res }]);
        setPhase("idle");
        setActiveAction(null);
      });
    }, 1800);
  };

  const handleAction = (action: typeof QUICK_ACTIONS[0]) => {
    if (phase !== "idle") return;
    setActiveAction(action.label);
    triggerResponse(action.prompt);
  };

  const handleOrbClick = () => {
    if (phase !== "idle") return;
    setPhase("listening");
    setDisplayedResponse("");
    setTimeout(() => {
      const demos = ["What is a binary search tree?", "How does recursion work?", "Explain Big O notation", "What is a hash map?"];
      triggerResponse(demos[Math.floor(Math.random() * demos.length)]);
    }, 2000);
  };

  const handleTextSubmit = () => {
    if (!inputText.trim() || phase !== "idle") return;
    triggerResponse(inputText.trim());
    setInputText("");
  };

  const isActive = phase !== "idle";

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        body { font-family: 'Plus Jakarta Sans', sans-serif; background: #f0f6ff; }

        .page { min-height: 100vh; background: #f0f6ff; display: flex; flex-direction: column; font-family: 'Plus Jakarta Sans', sans-serif; position: relative; }

        /* ── Topbar ── */
        .topbar {
          background: linear-gradient(90deg, #1d4ed8, #2563eb 60%, #3b82f6);
          padding: 0 1.5rem; height: 50px;
          display: flex; align-items: center; justify-content: space-between;
          border-radius: 16px 16px 0 0;
          box-shadow: 0 2px 12px rgba(29,78,216,0.2);
        }
        .topbar-title { font-size: 1.6rem; font-weight: 800; color: white; }
        .topbar-right { display: flex; align-items: center; gap: 0.8rem; }
        .live-pill {
          display: flex; align-items: center; gap: 0.4rem;
          background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.25);
          border-radius: 999px; padding: 0.25rem 0.7rem;
          font-size: 0.68rem; font-weight: 700; color: white;
        }
        .live-dot { width: 6px; height: 6px; border-radius: 50%; background: #4ade80; animation: blink 1.4s infinite; }

        /* History icon button */
        .history-btn {
          position: relative; cursor: pointer;
          background: #f1f5f9; border: 1px solid #e2e8f0;
          border-radius: 8px; padding: 0.3rem 0.4rem;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.2s;
        }
        .history-btn:hover { background: #e2e8f0; }
        .history-btn-icon { font-size: 0.9rem; line-height: 1; }
        .history-badge {
          position: absolute; top: -5px; right: -5px;
          background: #f43f5e; color: white; font-size: 0.55rem; font-weight: 800;
          border-radius: 999px; padding: 1px 4px; min-width: 14px; text-align: center;
        }

        /* History drawer */
        .history-drawer {
          position: fixed; top: 0; left: 0; bottom: 0; width: 320px;
          background: white; box-shadow: 4px 0 24px rgba(0,0,0,0.12);
          z-index: 100; display: flex; flex-direction: column;
          transform: translateX(-100%); transition: transform 0.3s ease;
        }
        .history-drawer.open { transform: translateX(0); }
        .drawer-header {
          background: linear-gradient(90deg, #1d4ed8, #3b82f6);
          padding: 1rem 1.2rem; display: flex; align-items: center; justify-content: space-between;
        }
        .drawer-title { font-size: 0.9rem; font-weight: 800; color: white; }
        .drawer-close {
          background: rgba(255,255,255,0.2); border: none; cursor: pointer;
          color: white; border-radius: 6px; padding: 0.25rem 0.5rem; font-size: 1rem;
        }
        .drawer-body { flex: 1; overflow-y: auto; padding: 1rem; display: flex; flex-direction: column; gap: 0.6rem; }
        .drawer-body::-webkit-scrollbar { width: 3px; }
        .drawer-body::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 3px; }
        .drawer-empty { color: #94a3b8; font-size: 0.82rem; text-align: center; margin-top: 2rem; font-style: italic; }
        .drawer-item { padding: 0.7rem 0.9rem; border-radius: 10px; background: #f8faff; border-left: 3px solid #c7d2fe; }
        .drawer-q { color: #4f46e5; font-weight: 700; font-size: 0.75rem; margin-bottom: 4px; }
        .drawer-a { color: #64748b; font-size: 0.72rem; line-height: 1.5; }
        .drawer-overlay {
          position: fixed; inset: 0; background: rgba(0,0,0,0.25); z-index: 99;
          opacity: 0; pointer-events: none; transition: opacity 0.3s;
        }
        .drawer-overlay.open { opacity: 1; pointer-events: all; }

        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.25} }

        /* ── Subbar ── */
        .subbar {
          background: white; border-bottom: 1px solid #e2e8f0;
          padding: 0.45rem 1.5rem; display: flex; align-items: center; gap: 1rem;
          box-shadow: 0 1px 4px rgba(59,130,246,0.05);
        }
        .subbar-stat { display: flex; align-items: center; gap: 0.4rem; font-size: 0.73rem; color: #64748b; }
        .subbar-stat strong { color: #1e293b; font-weight: 700; }
        .subbar-divider { width: 1px; height: 14px; background: #e2e8f0; }
        .phase-badge { display: flex; align-items: center; gap: 0.35rem; padding: 0.18rem 0.6rem; border-radius: 999px; font-size: 0.68rem; font-weight: 700; }
        .phase-badge.idle      { background: #f1f5f9; color: #64748b; }
        .phase-badge.listening { background: #fef3c7; color: #d97706; }
        .phase-badge.thinking  { background: #ede9fe; color: #7c3aed; }
        .phase-badge.speaking  { background: #dcfce7; color: #16a34a; }
        .phase-badge-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
        .phase-badge.listening .phase-badge-dot,
        .phase-badge.speaking  .phase-badge-dot { animation: blink 0.8s infinite; }
        .phase-badge.thinking  .phase-badge-dot { animation: blink 0.5s infinite; }

        /* ── Main grid ── */
        .main { flex: 1; display: grid; grid-template-columns: 1fr 380px; gap: 1.25rem; padding: 1rem 1.5rem; }

        /* ── LEFT: column layout ── */
        .left-panel { display: flex; flex-direction: column; gap: 1rem; justify-content: center; }

        .orb-row { display: flex; gap: 1.25rem; }

        .orb-container {
          flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.4rem;
          background: white; border: 1px solid #e8edf5; border-radius: 20px;
          padding: 1.4rem 0.8rem; box-shadow: 0 4px 24px rgba(59,130,246,0.08);
        }
        .orb-container-label { font-size: 0.62rem; font-weight: 800; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.12em; }

        .orb-wrap { position: relative; cursor: pointer; padding: 28px; }
        .ring { position: absolute; border-radius: 50%; border: 1.5px solid rgba(99,102,241,0.2); animation: expand 3s ease-out infinite; pointer-events: none; }
        .ring-1 { inset: 20px; animation-delay: 0s; }
        .ring-2 { inset: 7px; animation-delay: 0.9s; }
        .ring-3 { inset: -6px; animation-delay: 1.8s; }
        @keyframes expand { 0%{opacity:0.55;transform:scale(0.94)} 100%{opacity:0;transform:scale(1.18)} }

        .orb-user { width: 110px; height: 110px; border-radius: 50%; position: relative; overflow: hidden;
          box-shadow: 0 0 30px rgba(37,99,235,0.4), 0 6px 18px rgba(37,99,235,0.2); transition: transform 0.3s; }
        .orb-user:hover { transform: scale(1.05); }
        .orb-user .orb-inner { width: 100%; height: 100%; border-radius: 50%;
          background: conic-gradient(from 0deg, #1e3a8a, #2563eb, #06b6d4, #3b82f6, #1e3a8a);
          animation: spin-orb 6s linear infinite; }

        .orb-ai { width: 110px; height: 110px; border-radius: 50%; position: relative; overflow: hidden;
          box-shadow: 0 0 30px rgba(99,102,241,0.45), 0 6px 18px rgba(99,102,241,0.2); transition: transform 0.3s; }
        .orb-ai:hover { transform: scale(1.05); }
        .orb-ai .orb-inner { width: 100%; height: 100%; border-radius: 50%;
          background: conic-gradient(from 0deg, #1e1b4b, #4f46e5, #7c3aed, #8b5cf6, #1e1b4b);
          animation: spin-orb 6s linear infinite; }

        @keyframes spin-orb { to { transform: rotate(360deg); } }
        .phase-idle      .orb-inner { animation-duration: 9s; filter: saturate(0.65) brightness(0.88); }
        .phase-listening .orb-user .orb-inner { animation-duration: 1.4s; filter: saturate(1.5) brightness(1.12); }
        .phase-thinking  .orb-ai .orb-inner   { animation-duration: 2.5s; filter: saturate(1.1) brightness(0.96); }
        .phase-speaking  .orb-ai .orb-inner   { animation-duration: 1.8s; filter: saturate(1.4) brightness(1.08); }

        .orb-overlay { position: absolute; inset: 0; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; background: rgba(15,15,35,0.22); backdrop-filter: blur(3px); gap: 5px; }
        .orb-label { font-size: 0.65rem; font-weight: 700; color: white; letter-spacing: 0.06em; text-shadow: 0 1px 4px rgba(0,0,0,0.3); }
        .orb-waves { display: flex; gap: 3px; align-items: center; height: 18px; }
        .wave-bar { width: 3px; border-radius: 3px; background: rgba(255,255,255,0.85); height: 4px; }
        .phase-listening .wave-bar { animation: wav 0.55s ease-in-out infinite alternate; }
        .phase-speaking  .wave-bar { animation: wav 0.35s ease-in-out infinite alternate; }
        .phase-thinking  .wave-bar { animation: pulsebar 0.9s ease-in-out infinite; }
        .wave-bar:nth-child(1){animation-delay:0s} .wave-bar:nth-child(2){animation-delay:.1s}
        .wave-bar:nth-child(3){animation-delay:.2s} .wave-bar:nth-child(4){animation-delay:.3s}
        .wave-bar:nth-child(5){animation-delay:.4s}
        @keyframes wav { from{height:3px} to{height:18px} }
        @keyframes pulsebar { 0%,100%{height:3px} 50%{height:11px} }

        .transcript-bubble {
          background: white; border: 1px solid #e2e8f0; border-radius: 12px;
          padding: 0.6rem 0.9rem; text-align: center; width: 100%; transition: border-color 0.3s;
        }
        .transcript-bubble.active { border-color: #c7d2fe; }
        .transcript-label { font-size: 0.58rem; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.25rem; }
        .transcript-text  { font-size: 0.78rem; color: #334155; font-weight: 500; line-height: 1.4; min-height: 1.2em; }
        .transcript-empty { color: #cbd5e1; font-weight: 400; font-style: italic; font-size: 0.75rem; }

        /* Input row */
        .input-row {
          display: flex; gap: 0.6rem; align-items: center;
          background: white; border: 1px solid #e2e8f0; border-radius: 14px;
          padding: 0.5rem 0.6rem; box-shadow: 0 2px 10px rgba(59,130,246,0.07);
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .input-row:focus-within { border-color: #a5b4fc; box-shadow: 0 4px 16px rgba(99,102,241,0.13); }
        .input-row input { flex: 1; border: none; outline: none; font-size: 0.84rem; color: #1e293b; font-family: inherit; background: transparent; }
        .input-row input::placeholder { color: #cbd5e1; }
        .input-row input:disabled { opacity: 0.5; cursor: not-allowed; }
        .send-btn {
          width: 32px; height: 32px; border-radius: 50%; border: none; cursor: pointer;
          background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white;
          font-size: 0.9rem; display: flex; align-items: center; justify-content: center;
          transition: transform 0.2s, opacity 0.2s; flex-shrink: 0;
        }
        .send-btn:hover { transform: scale(1.1); }
        .send-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }

        /* ── RIGHT panel ── */
        .right-panel { display: flex; flex-direction: column; gap: 1rem; }

        .panel-card {
          flex: 1; background: white; border: 1px solid #e8edf5; border-radius: 16px;
          padding: 1rem 1.1rem; box-shadow: 0 2px 12px rgba(59,130,246,0.05);
          display: flex; flex-direction: column;
        }
        .panel-title { font-size: 0.75rem; font-weight: 800; color: #16a34a; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.7rem; }

        .action-list { display: flex; flex-direction: column; gap: 0.4rem; }
        .action-item {
          display: flex; align-items: center; gap: 0.7rem;
          padding: 0.65rem 0.85rem; border-radius: 10px;
          background: #f8faff; border: 1px solid #e8edf5;
          cursor: pointer; transition: all 0.2s; position: relative; overflow: hidden;
        }
        .action-item::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: linear-gradient(90deg, rgba(99,102,241,0.08), transparent); transition: width 0.3s; }
        .action-item:hover::before { width: 100%; }
        .action-item:hover { border-color: rgba(99,102,241,0.3); transform: translateX(4px); }
        .action-item.active  { background: rgba(99,102,241,0.07); border-color: rgba(99,102,241,0.35); }
        .action-item.disabled { opacity: 0.38; cursor: not-allowed; }
        .action-item.disabled:hover { transform: none; }
        .action-icon  { font-size: 1rem; width: 22px; text-align: center; position: relative; z-index: 1; }
        .action-label { font-size: 0.81rem; color: #334155; font-weight: 600; flex: 1; position: relative; z-index: 1; }
        .action-arrow { color: #c7d2fe; font-size: 0.85rem; transition: all 0.2s; position: relative; z-index: 1; }
        .action-item:hover .action-arrow { transform: translateX(4px); color: #6366f1; }

        /* Response card */
        .response-card {
          flex: 1; background: white; border: 1px solid #e8edf5; border-radius: 16px;
          padding: 1rem 1.1rem; box-shadow: 0 2px 12px rgba(59,130,246,0.05);
          display: flex; flex-direction: column; transition: border-color 0.3s, box-shadow 0.3s;
        }
        .response-card.active { border-color: #a5b4fc; box-shadow: 0 4px 20px rgba(99,102,241,0.12); }
        .response-header { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.7rem; }
        .response-dot { width: 8px; height: 8px; border-radius: 50%; background: #e2e8f0; flex-shrink: 0; transition: background 0.3s; }
        .response-dot.active { background: #6366f1; animation: pulsedot 1s infinite; }
        @keyframes pulsedot { 0%,100%{box-shadow:0 0 0 0 rgba(99,102,241,0.4)} 50%{box-shadow:0 0 0 5px rgba(99,102,241,0)} }
        .response-title { font-size: 0.65rem; font-weight: 800; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.1em; }
        .response-body  { flex: 1; font-size: 0.84rem; color: #334155; line-height: 1.75; overflow-y: auto; }
        .response-empty { color: #cbd5e1; font-style: italic; font-size: 0.8rem; }
        .cursor { display: inline-block; width: 2px; height: 13px; background: #6366f1; margin-left: 2px; animation: blink 0.65s infinite; vertical-align: middle; }
      `}</style>

      {/* History Drawer Overlay */}
      <div className={`drawer-overlay ${showHistory ? "open" : ""}`} onClick={() => setShowHistory(false)} />

      {/* History Drawer */}
      <div className={`history-drawer ${showHistory ? "open" : ""}`}>
        <div className="drawer-header">
          <span className="drawer-title">🕓 Chat History ({history.length})</span>
          <button className="drawer-close" onClick={() => setShowHistory(false)}>✕</button>
        </div>
        <div className="drawer-body">
          {history.length === 0
            ? <div className="drawer-empty">No questions asked yet.</div>
            : [...history].reverse().map((h, i) => (
              <div key={i} className="drawer-item">
                <div className="drawer-q">Q: {h.q}</div>
                <div className="drawer-a">{h.a.slice(0, 120)}…</div>
              </div>
            ))
          }
        </div>
      </div>

      <div className="page">

        {/* Topbar */}
        <div className="topbar">
          <span className="topbar-title">AI Tutor</span>
          <div className="topbar-right">
            <div className="live-pill"><div className="live-dot" />Live Session</div>
          </div>
        </div>

        {/* Subbar */}
        <div className="subbar">
          <div style={{marginRight:"0.5rem"}}>
            <button className="history-btn" onClick={() => setShowHistory(true)}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="14" height="14" rx="3" stroke="#475569" strokeWidth="1.5"/>
                <rect x="1" y="1" width="5" height="14" rx="2" fill="#475569" fillOpacity="0.15"/>
                <line x1="7.5" y1="5" x2="12.5" y2="5" stroke="#475569" strokeWidth="1.3" strokeLinecap="round"/>
                <line x1="7.5" y1="8" x2="12.5" y2="8" stroke="#475569" strokeWidth="1.3" strokeLinecap="round"/>
                <line x1="7.5" y1="11" x2="12.5" y2="11" stroke="#475569" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              {history.length > 0 && <span className="history-badge">{history.length}</span>}
            </button>
          </div>
          <div className="subbar-divider" />
          <div className="subbar-stat">Questions asked: <strong>&nbsp;{history.length}</strong></div>
          <div className="subbar-divider" />
          <div className="subbar-stat">Mode: <strong>&nbsp;Voice + Click</strong></div>
          <div className="subbar-divider" />
          <div className={`phase-badge ${phase}`}>
            <div className="phase-badge-dot" />
            {phase === "idle" ? "Ready" : phase === "listening" ? "Listening" : phase === "thinking" ? "Processing" : "Responding"}
          </div>
        </div>

        {/* Main */}
        <div className="main">

          {/* Left panel */}
          <div className={`left-panel phase-${phase}`}>

            {/* Text input above orbs */}
            <div className="input-row">
              <input
                type="text"
                placeholder="Type your question and press Enter…"
                value={inputText}
                disabled={phase !== "idle"}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleTextSubmit()}
              />
              <button className="send-btn" disabled={phase !== "idle" || !inputText.trim()} onClick={handleTextSubmit}>➤</button>
            </div>

            {/* Two orb containers side by side */}
            <div className="orb-row">

              {/* User Container */}
              <div className="orb-container">
                <div className="orb-wrap" onClick={handleOrbClick}>
                  <div className="ring ring-1" /><div className="ring ring-2" /><div className="ring ring-3" />
                  <div className="orb-user">
                    <div className="orb-inner" />
                    <div className="orb-overlay">
                      <div className="orb-waves">
                        <div className="wave-bar"/><div className="wave-bar"/><div className="wave-bar"/>
                        <div className="wave-bar"/><div className="wave-bar"/>
                      </div>
                      <div className="orb-label">{phase === "listening" ? "Listening…" : "Tap to speak"}</div>
                    </div>
                  </div>
                </div>
                <span className="orb-container-label">You</span>
              </div>

              {/* AI Container */}
              <div className="orb-container">
                <div className="orb-wrap">
                  <div className="ring ring-1" /><div className="ring ring-2" /><div className="ring ring-3" />
                  <div className="orb-ai">
                    <div className="orb-inner" />
                    <div className="orb-overlay">
                      <div className="orb-waves">
                        <div className="wave-bar"/><div className="wave-bar"/><div className="wave-bar"/>
                        <div className="wave-bar"/><div className="wave-bar"/>
                      </div>
                      <div className="orb-label">{phase === "thinking" ? "Thinking…" : phase === "speaking" ? "Speaking…" : "Ready"}</div>
                    </div>
                  </div>
                </div>
                <span className="orb-container-label">AI Tutor</span>
              </div>

            </div>

          </div>

          {/* Right panel — AI Response on top, Quick Actions below, equal halves */}
          <div className="right-panel">

            <div className={`response-card ${phase === "speaking" || phase === "thinking" ? "active" : ""}`}>
              <div className="response-header">
                <div className={`response-dot${phase === "speaking" ? " active" : ""}`} />
                <span className="response-title">AI Response</span>
              </div>
              <div className="response-body">
                {displayedResponse ? (
                  <>{displayedResponse}{phase === "speaking" && <span className="cursor" />}</>
                ) : phase === "thinking" ? (
                  <span style={{ color: "rgba(99,102,241,0.55)", fontStyle: "italic" }}>
                    Processing your question<span className="cursor" />
                  </span>
                ) : (
                  <span className="response-empty">Response will appear here…</span>
                )}
              </div>
            </div>

            <div className="panel-card">
              <div className="panel-title">Quick Actions</div>
              <div className="action-list">
                {QUICK_ACTIONS.map((a) => (
                  <div
                    key={a.label}
                    className={[
                      "action-item",
                      activeAction === a.label && isActive ? "active" : "",
                      isActive && activeAction !== a.label ? "disabled" : "",
                    ].join(" ").trim()}
                    onClick={() => handleAction(a)}
                  >
                    <span className="action-icon">{a.icon}</span>
                    <span className="action-label">{a.label}</span>
                    <span className="action-arrow">›</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}