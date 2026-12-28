import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setAllowed(!preference.matches);
      if (preference.matches) videoRef.current?.pause();
    };
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  const toggle = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) video.pause();
    else {
      setAllowed(true);
      try {
        await video.play();
      } catch {
        setPlaying(false);
      }
    }
  };
  if (failed) return null;
  return (
    <>
      <video
        ref={videoRef}
        className="hero-video"
        src={allowed ? src : undefined}
        poster={poster}
        autoPlay={allowed}
        loop
        muted
        playsInline
        preload={allowed ? "auto" : "none"}
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button
        className="video-toggle"
        onClick={toggle}
        aria-label={playing ? "Pause background video" : "Play background video"}
      >
        {playing ? <Pause size={13} /> : <Play size={13} />}
        <span>{playing ? "Pause film" : "Play film"}</span>
      </button>
    </>
  );
}
