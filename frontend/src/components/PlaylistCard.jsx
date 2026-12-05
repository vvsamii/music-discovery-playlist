import { ChevronRight, ListMusic } from "lucide-react";

export default function PlaylistCard({ playlist, onClick }) {
  return (
    <button className="playlist-card" onClick={onClick}>
      <div className="playlist-art">
        <ListMusic size={35} />
        <span>{String(playlist.track_count || 0).padStart(2, "0")} TRACKS</span>
      </div>
      <div>
        <b>{playlist.name}</b>
        <small>
          {playlist.track_count} tracks
          {playlist.updated_at ? ` · Updated ${new Date(playlist.updated_at).toLocaleDateString()}` : ""}
        </small>
      </div>
      <ChevronRight size={18} />
    </button>
  );
}
