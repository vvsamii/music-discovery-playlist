import { Menu, Sparkles } from "lucide-react";

export default function Topbar({ page, onMenu, onToggleChat }) {
  return (
    <header className="topbar">
      <button className="icon-btn mobile-menu" onClick={onMenu}><Menu /></button>
      <div className="crumb">YOUR MUSIC / <b>{page === "playlist" ? "PLAYLIST" : page.toUpperCase()}</b></div>
      <button className="chat-launch" onClick={onToggleChat}><Sparkles size={16} /> Music assistant</button>
    </header>
  );
}
