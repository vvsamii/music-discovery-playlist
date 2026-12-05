import { Compass, Headphones, ListMusic, LogOut, Settings } from "lucide-react";

const navigation = [
  ["discover", "Discover", Compass],
  ["playlists", "Your playlists", ListMusic],
  ["settings", "Settings", Settings],
];

export default function Sidebar({ user, page, mobileOpen, onNavigate, onLogout }) {
  return (
    <aside className={`sidebar ${mobileOpen ? "show" : ""}`}>
      <div className="brand"><span className="brand-mark"><Headphones /></span> SONORA</div>
      <div className="nav-label">YOUR SPACE</div>
      {navigation.map(([id, label, Icon]) => (
        <button
          key={id}
          className={`nav-item ${page === id || (page === "playlist" && id === "playlists") ? "active" : ""}`}
          onClick={() => onNavigate(id)}
        >
          <Icon size={19} />{label}
        </button>
      ))}
      <div className="sidebar-bottom">
        <div className="profile-mini">
          <div className="avatar">{(user.display_name || user.username || "U")[0].toUpperCase()}</div>
          <div><b>{user.display_name || user.username}</b><small>Music explorer</small></div>
        </div>
        <button className="nav-item" onClick={onLogout}><LogOut size={18} /> Sign out</button>
      </div>
    </aside>
  );
}
