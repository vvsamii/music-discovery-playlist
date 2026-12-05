import { Disc3, Heart, Plus, ThumbsDown, X } from "lucide-react";

function Cover({ src }) {
  return (
    <div className="cover">
      {src ? (
        <img src={src} alt="" onError={(event) => {
          event.currentTarget.style.display = "none";
        }} />
      ) : (
        <div className="cover-fallback"><Disc3 size={28} /></div>
      )}
    </div>
  );
}

export default function TrackCard({
  track,
  onFeedback,
  onDismiss,
  onAdd,
  showDismiss = true,
}) {
  return (
    <div className="track">
      <Cover src={track.cover_url} />
      <div className="track-info">
        <strong>{track.title}</strong>
        <span>{track.artist || "Unknown artist"}</span>
        {track.reason && <small>{track.reason}</small>}
      </div>
      <div className="track-actions">
        {onFeedback && (
          <>
            <button
              title="Love"
              className={track.feedback === 1 ? "liked" : ""}
              onClick={() => onFeedback(track, track.feedback === 1 ? null : 1)}
            >
              <Heart size={17} fill={track.feedback === 1 ? "currentColor" : "none"} />
            </button>
            <button
              title="Not for me"
              className={track.feedback === -1 ? "hated" : ""}
              onClick={() => onFeedback(track, track.feedback === -1 ? null : -1)}
            >
              <ThumbsDown size={17} />
            </button>
          </>
        )}
        {onAdd && <button title="Add to playlist" onClick={() => onAdd(track)}><Plus size={17} /></button>}
        {showDismiss && onDismiss && <button title="Dismiss" onClick={() => onDismiss(track)}><X size={17} /></button>}
      </div>
    </div>
  );
}

export { Cover };
