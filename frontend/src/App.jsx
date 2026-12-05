import { useEffect, useState } from "react";
import { X } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import ChatPanel from "./components/ChatPanel";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Discover from "./pages/Discover";
import Playlists from "./pages/Playlists";
import PlaylistDetails from "./pages/PlaylistDetails";
import Settings from "./pages/Settings";
import { useAuth } from "./hooks/useAuth";
import { request } from "./services/api";

export default function App() {
  const { user, setUser, checking, signIn, signOut } = useAuth();
  const [authMode, setAuthMode] = useState("login");
  const [page, setPage] = useState("discover");
  const [recommendations, setRecommendations] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [activePlaylist, setActivePlaylist] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    if (user) setProfile(user);
  }, [user]);

  function notify(message) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2800);
  }

  async function loadRecommendations() {
    setLoading(true);
    setError("");
    try {
      const data = await request("/recommendations");
      setRecommendations(data.recommendations || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadPlaylists() {
    try {
      const data = await request("/playlists");
      setPlaylists(data.playlists || []);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    if (!user) return;
    if (page === "discover") loadRecommendations();
    if (page === "playlists") loadPlaylists();
  }, [user, page]);

  async function feedback(track, score) {
    try {
      if (score === null) {
        await request(`/recordings/${track.mbid}/feedback`, "DELETE");
      } else {
        await request(`/recordings/${track.mbid}/feedback`, "PUT", { score });
      }
      setRecommendations((current) => current.map((item) =>
        item.mbid === track.mbid ? { ...item, feedback: score } : item
      ));
    } catch (err) {
      notify(err.message);
    }
  }

  async function dismiss(track) {
    try {
      await request(`/recommendations/${track.recommendation_id}/dismiss`, "POST", {});
      setRecommendations((current) => current.filter((item) => item.mbid !== track.mbid));
    } catch (err) {
      notify(err.message);
    }
  }

  async function syncRecommendations() {
    setLoading(true);
    setError("");
    try {
      await request("/recommendations/sync", "POST", {});
      await loadRecommendations();
      notify("Your recommendations are refreshed.");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function openPlaylist(playlist) {
    try {
      const data = await request(`/playlists/${playlist.id}`);
      setActivePlaylist(data);
      setPage("playlist");
    } catch (err) {
      notify(err.message);
    }
  }

  async function createPlaylist() {
    const name = window.prompt("Name your playlist");
    if (!name?.trim()) return;
    try {
      const created = await request("/playlists", "POST", { name: name.trim(), recording_mbids: [] });
      setPlaylists((current) => [created, ...current]);
      await openPlaylist(created);
    } catch (err) {
      notify(err.message);
    }
  }

  async function addTrackToPlaylist() {
    setPage("playlists");
    notify("Open a playlist and use Add by MBID to add a track.");
  }

  async function logout() {
    await signOut();
    setPage("discover");
    setActivePlaylist(null);
  }

  if (checking) return <div className="empty"><div className="loader" /><p>Loading your music space…</p></div>;
  if (!user) {
    const authProps = { onAuth: signIn, onSwitch: () => setAuthMode((mode) => mode === "login" ? "register" : "login") };
    return authMode === "login" ? <Login {...authProps} /> : <Register {...authProps} />;
  }

  return (
    <div className="app-shell">
      <Sidebar
        user={user}
        page={page}
        mobileOpen={mobileNavOpen}
        onNavigate={(nextPage) => { setPage(nextPage); setMobileNavOpen(false); }}
        onLogout={logout}
      />
      <main className="main">
        <Topbar page={page} onMenu={() => setMobileNavOpen((open) => !open)} onToggleChat={() => setChatOpen((open) => !open)} />
        {error && <div className="notice"><span>{error}</span><button onClick={() => setError("")}><X size={16} /></button></div>}
        {page === "discover" && (
          <Discover
            recommendations={recommendations}
            loading={loading}
            error={error}
            onSync={syncRecommendations}
            onFeedback={feedback}
            onDismiss={dismiss}
            onAdd={addTrackToPlaylist}
            onGoSettings={() => setPage("settings")}
          />
        )}
        {page === "playlists" && <Playlists playlists={playlists} onCreate={createPlaylist} onOpen={openPlaylist} />}
        {page === "playlist" && activePlaylist && (
          <PlaylistDetails
            playlist={activePlaylist}
            onBack={() => setPage("playlists")}
            onUpdate={setActivePlaylist}
            onRefresh={loadPlaylists}
            notify={notify}
          />
        )}
        {page === "settings" && <Settings profile={profile || user} onUpdate={(updated) => { setProfile(updated); setUser(updated); }} notify={notify} />}
      </main>
      {chatOpen && <ChatPanel onClose={() => setChatOpen(false)} notify={notify} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
