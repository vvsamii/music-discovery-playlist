import { ListMusic, Plus } from "lucide-react";
import PlaylistCard from "../components/PlaylistCard";

export default function Playlists({ playlists, onCreate, onOpen }) {
  return (
    <section className="content">
      <div className="page-heading">
        <span className="eyebrow">YOUR PERSONAL COLLECTION</span>
        <h1>Made by <em>you.</em></h1>
        <p>All the tracks you want to come back to.</p>
        <button className="primary" onClick={onCreate}><Plus size={17} /> New playlist</button>
      </div>
      <div className="playlist-grid">
        {playlists.map((playlist) => (
          <PlaylistCard key={playlist.id} playlist={playlist} onClick={() => onOpen(playlist)} />
        ))}
      </div>
      {!playlists.length && (
        <div className="empty">
          <div className="empty-icon"><ListMusic /></div>
          <h3>Your soundtrack, your rules.</h3>
          <p>Create a playlist and start collecting the music you love.</p>
        </div>
      )}
    </section>
  );
}
