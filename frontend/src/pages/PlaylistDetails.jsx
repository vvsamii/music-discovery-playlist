import { useState } from "react";
import { ArrowLeft, GripVertical, ListMusic, Music2, Plus, Trash2, X } from "lucide-react";
import { request } from "../services/api";
import { Cover } from "../components/TrackCard";

export default function PlaylistDetails({ playlist, onBack, onUpdate, onRefresh, notify }) {
  const [renaming, setRenaming] = useState(false);
  const [name, setName] = useState(playlist.name);
  const [draggedId, setDraggedId] = useState(null);

  async function saveName() {
    try {
      const updated = await request(`/playlists/${playlist.id}`, "PATCH", { name });
      onUpdate(updated);
      setRenaming(false);
      onRefresh();
    } catch (error) {
      notify(error.message);
    }
  }

  async function removePlaylist() {
    if (!window.confirm(`Delete "${playlist.name}"?`)) return;
    try {
      await request(`/playlists/${playlist.id}`, "DELETE");
      onBack();
      onRefresh();
    } catch (error) {
      notify(error.message);
    }
  }

  async function addByMbid() {
    const mbid = window.prompt("Paste a MusicBrainz recording ID (MBID)");
    if (!mbid) return;
    try {
      const updated = await request(`/playlists/${playlist.id}/items`, "POST", { recording_mbids: [mbid.trim()] });
      onUpdate(updated);
      notify("Track added.");
    } catch (error) {
      notify(error.message);
    }
  }

  async function deleteItem(item) {
    try {
      await request(`/playlists/${playlist.id}/items/${item.item_id}`, "DELETE");
      onUpdate({
        ...playlist,
        items: playlist.items.filter((entry) => entry.item_id !== item.item_id),
        track_count: playlist.track_count - 1,
      });
    } catch (error) {
      notify(error.message);
    }
  }

  async function reorder(targetId) {
    if (draggedId === null || draggedId === targetId) return;
    const items = [...playlist.items];
    const from = items.findIndex((item) => item.item_id === draggedId);
    const to = items.findIndex((item) => item.item_id === targetId);
    if (from < 0 || to < 0) return;
    const [moved] = items.splice(from, 1);
    items.splice(to, 0, moved);
    onUpdate({ ...playlist, items });
    setDraggedId(null);
    try {
      const updated = await request(`/playlists/${playlist.id}/items`, "PUT", { item_ids: items.map((item) => item.item_id) });
      onUpdate(updated);
    } catch (error) {
      notify(error.message);
    }
  }

  return (
    <section className="content">
      <button className="back-btn" onClick={onBack}><ArrowLeft size={16} /> All playlists</button>
      <div className="playlist-header">
        <div className="playlist-large-art"><ListMusic size={58} /></div>
        <div className="playlist-title">
          <span className="eyebrow">YOUR PLAYLIST</span>
          {renaming ? (
            <div className="rename">
              <input value={name} onChange={(event) => setName(event.target.value)} />
              <button className="primary small" onClick={saveName}>Save</button>
              <button className="secondary small" onClick={() => setRenaming(false)}>Cancel</button>
            </div>
          ) : <h1>{playlist.name}</h1>}
          <p>{playlist.track_count} tracks · Created {playlist.created_at ? new Date(playlist.created_at).toLocaleDateString() : "recently"}</p>
          <div className="inline-actions">
            <button className="secondary small" onClick={() => setRenaming(true)}>Rename</button>
            <button className="secondary small" onClick={addByMbid}><Plus size={14} /> Add by MBID</button>
            <button className="danger small" onClick={removePlaylist}><Trash2 size={14} /> Delete</button>
          </div>
        </div>
      </div>
      <div className="section-head"><div><span className="eyebrow">THE COLLECTION</span><h2>Tracks</h2></div></div>
      {playlist.items?.length ? (
        <div className="track-list">
          {playlist.items.map((track, index) => (
            <div key={track.item_id} draggable onDragStart={() => setDraggedId(track.item_id)} onDragOver={(event) => event.preventDefault()} onDrop={() => reorder(track.item_id)} className="track">
              <GripVertical className="grip" size={17} />
              <span className="track-number">{String(index + 1).padStart(2, "0")}</span>
              <Cover src={track.cover_url} />
              <div className="track-info"><strong>{track.title}</strong><span>{track.artist}</span></div>
              <button className="icon-btn" onClick={() => deleteItem(track)} title="Remove track"><X size={17} /></button>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty"><div className="empty-icon"><Music2 /></div><h3>This playlist is waiting for a first track.</h3><p>Add tracks using a MusicBrainz recording ID.</p></div>
      )}
    </section>
  );
}
