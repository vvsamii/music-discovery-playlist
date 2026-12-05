import { ChevronRight, Disc3, Headphones, RefreshCw } from "lucide-react";
import TrackCard from "../components/TrackCard";

export default function Discover({ recommendations, loading, error, onSync, onFeedback, onDismiss, onAdd, onGoSettings }) {
  return (
    <section className="content">
      <div className="hero">
        <div>
          <span className="eyebrow">CURATED FOR YOUR EARS</span>
          <h1>Find your<br /><em>next favorite.</em></h1>
          <p>A fresh mix of sounds picked from your listening taste.</p>
          <button className="primary" onClick={onSync} disabled={loading}>
            <RefreshCw size={16} className={loading ? "spin" : ""} /> {loading ? "Refreshing" : "Refresh discoveries"}
          </button>
        </div>
        <div className="hero-orb"><div className="orb-inner"><Disc3 size={84} /></div><span className="orb-dot dot-a" /><span className="orb-dot dot-b" /><span className="orb-dot dot-c" /></div>
        <div className="hero-index">NO. 001 <span>•</span> PERSONAL RADIO</div>
      </div>
      <div className="section-head">
        <div><span className="eyebrow">HANDPICKED FOR YOU</span><h2>Your discoveries <span className="count">{recommendations.length}</span></h2></div>
        <span className="muted">{recommendations.length ? "A little outside your usual." : "Your next chapter starts here."}</span>
      </div>
      {loading && !recommendations.length ? (
        <div className="empty"><div className="loader" /><p>Finding your next favorite…</p></div>
      ) : recommendations.length ? (
        <div className="track-list">
          {recommendations.map((track) => (
            <TrackCard key={track.mbid} track={track} onFeedback={onFeedback} onDismiss={onDismiss} onAdd={onAdd} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <div className="empty-icon"><Headphones size={30} /></div>
          <h3>Let's tune into you.</h3>
          <p>{error || "Link your ListenBrainz account in Settings to start receiving personalized recommendations."}</p>
          <button className="secondary" onClick={onGoSettings}>Connect ListenBrainz <ChevronRight size={16} /></button>
        </div>
      )}
    </section>
  );
}
