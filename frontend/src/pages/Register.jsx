import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { request } from "../services/api";
import { AuthLayout } from "./Login";

export default function Register({ onAuth, onSwitch }) {
  const [form, setForm] = useState({ display_name: "", email: "", username: "", password: "" });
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
      const profile = await request("/auth/register", "POST", form);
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
        <h2>Start your listening journey.</h2>
        <p className="muted">Create an account to get recommendations made for you.</p>
        <label>Display name<input name="display_name" value={form.display_name} onChange={change} placeholder="What should we call you?" /></label>
        <label>Email<input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" /></label>
        <label>Username<input required name="username" value={form.username} onChange={change} placeholder="Your username" /></label>
        <label>Password<input required type="password" name="password" value={form.password} onChange={change} placeholder="Your password" /></label>
        {error && <div className="error">{error}</div>}
        <button className="primary wide" disabled={busy}>{busy ? "One moment…" : "Create account"} <ChevronRight size={17} /></button>
        <p className="switch">Already have an account? <button type="button" className="text-btn" onClick={onSwitch}>Sign in</button></p>
      </form>
    </AuthLayout>
  );
}
