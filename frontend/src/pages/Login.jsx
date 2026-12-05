import { useState } from "react";
import { ChevronRight, Headphones } from "lucide-react";
import { request } from "../services/api";

export default function Login({ onAuth, onSwitch }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function change(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const profile = await request("/auth/login", "POST", form);
      onAuth(profile);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout>
      <form className="auth-form" onSubmit={submit}>
        <span className="eyebrow">WELCOME TO SONORA</span>
        <h2>Good to have you back.</h2>
        <p className="muted">Sign in to pick up where your ears left off.</p>
        <label>Username<input required name="username" value={form.username} onChange={change} placeholder="Your username" /></label>
        <label>Password<input required type="password" name="password" value={form.password} onChange={change} placeholder="Your password" /></label>
        {error && <div className="error">{error}</div>}
        <button className="primary wide" disabled={busy}>{busy ? "One moment…" : "Sign in"} <ChevronRight size={17} /></button>
        <p className="switch">New around here? <button type="button" className="text-btn" onClick={onSwitch}>Create an account</button></p>
      </form>
    </AuthLayout>
  );
}

export function AuthLayout({ children }) {
  return (
    <main className="auth">
      <div className="auth-art">
        <div className="brand"><span className="brand-mark"><Headphones /></span> SONORA</div>
        <div className="art-copy">
          <span className="eyebrow">YOUR NEXT FAVORITE IS OUT THERE</span>
          <h1>Find the music<br />that <em>finds you.</em></h1>
          <p>A little curiosity. A lot of good music. Discover your next obsession.</p>
          <div className="sound-bars">{Array.from({ length: 32 }, (_, index) => (
            <i key={index} style={{ height: `${18 + Math.abs(Math.sin(index * 2.2)) * 68}px` }} />
          ))}</div>
        </div>
        <span className="art-foot">LISTEN CLOSER. DISCOVER MORE.</span>
      </div>
      {children}
    </main>
  );
}
