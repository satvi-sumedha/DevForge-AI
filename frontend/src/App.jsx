
import { useState } from "react";
import "./App.css";

export default function App() {
  const [requirement, setRequirement] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function runArchitect() {
    if (requirement.trim().length < 20) {
      setError("Please describe your project in at least 20 characters.");
      return;
    }

    setLoading(true);
    setError("");
    setResult("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/architect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requirement })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Request failed");
      setResult(data.result);
    } catch (err) {
      setError("Could not reach the Architect. Check that your backend is running on port 8000.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand"><span>✳</span> DevForge<span className="ai">AI</span></div>
        <p className="side-label">WORKSPACE</p>
        <div className="nav active">▦ &nbsp; Overview</div>
        <div className="nav">⌘ &nbsp; Projects</div>
        <p className="side-label">YOUR AI TEAM</p>
        <div className="nav selected">✦ &nbsp; Software Architect <small>ACTIVE</small></div>
        <div className="nav">⌘ &nbsp; Developer <small>SOON</small></div>
        <div className="nav">◈ &nbsp; Debugger <small>SOON</small></div>
        <div className="nav">✓ &nbsp; QA Engineer <small>SOON</small></div>
        <div className="nav">♧ &nbsp; Security <small>SOON</small></div>
        <div className="nav">◎ &nbsp; Mentor <small>SOON</small></div>
        <div className="sidebar-bottom">POWERED BY<br/><b>AWS STRANDS AGENTS</b><br/><span>Local AI · Ollama · Gemma 2B</span></div>
      </aside>

      <main className="main">
        <header><span>DEVFORGE / WORKSPACE</span><div className="status"><i/> LOCAL SYSTEM ONLINE</div></header>
        <section className="welcome">
          <div className="eyebrow">YOUR PERSONAL AI ENGINEERING TEAM</div>
          <h1>Build something<br/><em>extraordinary.</em></h1>
          <p>From a rough idea to a clear engineering plan. Let your AI Architect think through the details.</p>
        </section>

        <section className="stats">
          <div><span>AI AGENTS</span><strong>01 <small>/ 06 active</small></strong></div>
          <div><span>ENGINE</span><strong>Gemma 2B</strong></div>
          <div><span>FRAMEWORK</span><strong>Strands Agents</strong></div>
        </section>

        <section className="workspace">
          <div className="section-heading"><span className="number">01</span><div><h2>Start with your idea</h2><p>Describe what you want to build. Your Architect will create the blueprint.</p></div></div>
          <label>PROJECT REQUIREMENTS</label>
          <textarea value={requirement} onChange={e => setRequirement(e.target.value)} placeholder="I want to build a student project management platform where students can register, log in, create projects, track progress, and manage their work..."/>
          <div className="action-row"><span>✦ &nbsp; SOFTWARE ARCHITECT · GEMMA 2B</span><button onClick={runArchitect} disabled={loading}>{loading ? "Thinking..." : "Generate architecture  →"}</button></div>
          {error && <p className="error">{error}</p>}
        </section>

        {result && <section className="result"><div className="result-title"><span>✦ ARCHITECTURE BLUEPRINT</span><button onClick={() => navigator.clipboard.writeText(result)}>Copy result</button></div><pre>{result}</pre></section>}

        <footer>DEVFORGE AI <span>Designed to turn ideas into working software.</span></footer>
      </main>
    </div>
  );
}
