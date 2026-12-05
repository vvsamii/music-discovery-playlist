import { useState } from "react";
import { Send, Sparkles, X } from "lucide-react";
import { request } from "../services/api";

export default function ChatPanel({ onClose, notify }) {
  const [messages, setMessages] = useState([{
    role: "assistant",
    content: "Hey! I can help you explore your recommendations and build playlists. What are you in the mood for?",
  }]);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(event) {
    event.preventDefault();
    if (!value.trim() || busy) return;

    const message = value.trim();
    const history = messages.slice(-10);
    setMessages((current) => [...current, { role: "user", content: message }]);
    setValue("");
    setBusy(true);

    try {
      const data = await request("/chat", "POST", { message, history });
      const reply = data.reply + (data.action_error ? ` (${data.action_error})` : "");
      setMessages((current) => [...current, { role: "assistant", content: reply }]);
      if (data.playlist) notify(`Playlist "${data.playlist.name}" updated.`);
    } catch (error) {
      setMessages((current) => [...current, { role: "assistant", content: error.message }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <aside className="chat-panel">
      <div className="chat-head">
        <div className="chat-avatar"><Sparkles /></div>
        <div><b>Your music assistant</b><small>Here for the deep cuts.</small></div>
        <button className="icon-btn" onClick={onClose}><X /></button>
      </div>
      <div className="chat-messages">
        {messages.map((message, index) => (
          <div key={index} className={`bubble ${message.role}`}>{message.content}</div>
        ))}
        {busy && <div className="bubble assistant typing">Thinking<span> ···</span></div>}
      </div>
      <form className="chat-input" onSubmit={send}>
        <input value={value} onChange={(event) => setValue(event.target.value)} placeholder="Ask about your music…" maxLength={2000} />
        <button className="primary" disabled={!value.trim() || busy}><Send size={17} /></button>
      </form>
    </aside>
  );
}
