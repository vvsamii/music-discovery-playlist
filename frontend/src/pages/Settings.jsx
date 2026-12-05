import { useState } from "react";
import { Headphones, Link2, Settings as SettingsIcon, Unlink } from "lucide-react";
import { request } from "../services/api";

export default function Settings({ profile, onUpdate, notify }) {
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);

  async function link(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const updated = await request("/me/listenbrainz", "PUT", { token });
      onUpdate(updated);
      setToken("");
      notify("ListenBrainz connected.");
    } catch (error) {
      notify(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function unlink() {
    if (!window.confirm("Unlink your ListenBrainz account?")) return;
    try {
      await request("/me/listenbrainz", "DELETE");
      onUpdate(await request("/me"));
      notify("ListenBrainz unlinked.");
    } catch (error) {
      notify(error.message);
    }
  }

  return (
    <section className="content settings">
      <div className="page-heading"><span className="eyebrow">MAKE IT YOURS</span><h1>Your <em>settings.</em></h1><p>Manage your account and listening connections.</p></div>
      <div className="settings-card">
        <div className="settings-title"><div className="settings-icon"><SettingsIcon /></div><div><h3>Account details</h3><p>Your SONORA profile</p></div></div>
        <div className="detail-row"><span>Display name</span><b>{profile.display_name || "—"}</b></div>
        <div className="detail-row"><span>Username</span><b>{profile.username}</b></div>
        <div className="detail-row"><span>Email</span><b>{profile.email || "—"}</b></div>
      </div>
      <div className="settings-card">
        <div className="settings-title">
          <div className="settings-icon"><Headphones /></div>
          <div><h3>ListenBrainz</h3><p>Connect your listening history to power your recommendations.</p></div>
          <span className={`status ${profile.listenbrainz?.linked ? "connected" : ""}`}>{profile.listenbrainz?.linked ? "CONNECTED" : "NOT CONNECTED"}</span>
        </div>
        {profile.listenbrainz?.linked ? (
          <>
            <div className="connected-account"><span className="connected-dot" /><div><b>{profile.listenbrainz.username}</b><small>Listening history is linked</small></div></div>
            <button className="danger" onClick={unlink}><Unlink size={16} /> Unlink account</button>
          </>
        ) : (
          <form onSubmit={link}>
            <label>Personal access token<input value={token} onChange={(event) => setToken(event.target.value)} placeholder="Paste your ListenBrainz token" required /></label>
            <p className="hint">Create or find your token in your ListenBrainz account settings. Your token is stored securely by your backend and is never displayed here again.</p>
            <button className="primary" disabled={busy || !token.trim()}><Link2 size={16} />{busy ? "Connecting…" : "Connect ListenBrainz"}</button>
          </form>
        )}
      </div>
    </section>
  );
}
