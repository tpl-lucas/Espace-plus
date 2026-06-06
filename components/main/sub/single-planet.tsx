"use client";

import React, { useState, useRef, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { getPlanetBySlug, PlanetDetails } from "@/utils/planet-data";

/* ───────────────────────────────────────────
   ONGLETS
   ─────────────────────────────────────────── */
const TABS = [
  { key: "details", label: "Détails" },
  { key: "composition", label: "en-quoi-elle-est" },
  { key: "surface", label: "La Surface" },
  { key: "sound", label: "Le Son" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

/* ───────────────────────────────────────────
   COMPOSANT PRINCIPAL
   ─────────────────────────────────────────── */
const SinglePlanetContent = () => {
  const params = useParams();
  const router = useRouter();
  const slug = (params?.name as string) || "";
  const planet = getPlanetBySlug(slug);

  const [activeTab, setActiveTab] = useState<TabKey>("details");
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("0:00");
  const [duration, setDuration] = useState("0:00");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setActiveTab("details");
    setIsPlaying(false);
    setProgress(0);
  }, [slug]);

  if (!planet) {
    return (
      <div style={styles.container}>
        <div style={styles.notFound}>
          <p style={{ color: "#ffffff88", fontFamily: "'Outfit', sans-serif", fontSize: "1.125rem" }}>
            Planète introuvable.
          </p>
          <button
            type="button"
            onClick={() => router.push("/Univers")}
            style={styles.backBtn}
          >
            ← Retour à l&apos;univers
          </button>
        </div>
      </div>
    );
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const curr = audioRef.current.currentTime;
    const dur = audioRef.current.duration || 0;
    setProgress(dur > 0 ? (curr / dur) * 100 : 0);
    setCurrentTime(formatTime(curr));
    setDuration(formatTime(dur));
  };

  return (
    <div style={styles.container}>
      {/* Lien retour */}
       <button
       type="button"
     onClick={() => router.push("/Univers")}
     style={{ ...styles.backLink, color: "#ffffff55", padding: "3rem" }}
    onMouseOver={(e) => {
    (e.currentTarget as HTMLElement).style.color = planet.color;
  }}
  onMouseOut={(e) => {
    (e.currentTarget as HTMLElement).style.color = "#ffffff55";
  }}
>
  ← single-planet
</button>

      {/* Tabs */}
      <nav style={styles.tabNav}>
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            style={{
              ...styles.tabBtn,
              color: activeTab === tab.key ? "#fff" : "#ffffff55",
              borderBottom:
                activeTab === tab.key
                  ? `2px solid ${planet.color}`
                  : "2px solid transparent",
            }}
            onMouseOver={(e) => {
              if (activeTab !== tab.key) {
                (e.currentTarget as HTMLElement).style.color = "#ffffffaa";
              }
            }}
            onMouseOut={(e) => {
              if (activeTab !== tab.key) {
                (e.currentTarget as HTMLElement).style.color = "#ffffff55";
              }
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Contenu principal */}
      <div style={styles.content}>
        {/* Nom */}
        <h1 style={{ ...styles.title, textShadow: `0 0 2.5rem ${planet.color}44` }}>
          {planet.name}
        </h1>

        {/* Image planète */}
        <div style={styles.planetImageWrapper}>
          <div
            style={{
              ...styles.planetGlow,
              background: `radial-gradient(circle, ${planet.color}22 0%, transparent 70%)`,
            }}
          />
          <img
            src={planet.texture}
            alt={planet.name}
            style={styles.planetImage}
          />
        </div>

        {/* Contenu de l'onglet */}
        <div style={styles.tabContent}>
          {activeTab === "details" && (
            <div style={styles.fadeIn}>
              <p style={styles.description}>{planet.details.description}</p>
              <div style={styles.statsGrid}>
                <StatRow label="La rotation" value={planet.details.rotation} color={planet.color} />
                <StatRow label="Période orbitale" value={planet.details.orbitalPeriod} color={planet.color} />
                <StatRow label="Radius" value={planet.details.radius} color={planet.color} />
                <StatRow label="La Température" value={planet.details.temperature} color={planet.color} />
                <StatRow label="Gravité" value={planet.details.gravity} color={planet.color} />
                <StatRow label="Lunes" value={planet.details.moons} color={planet.color} />
              </div>
            </div>
          )}

          {activeTab === "composition" && (
            <div style={styles.fadeIn}>
              <p style={styles.description}>{planet.composition.description}</p>
              <div style={styles.statsGrid}>
                <StatRow label="La rotation" value={planet.details.rotation} color={planet.color} />
                <StatRow label="Période orbitale" value={planet.details.orbitalPeriod} color={planet.color} />
                <StatRow label="Radius" value={planet.details.radius} color={planet.color} />
                <StatRow label="La Température" value={planet.details.temperature} color={planet.color} />
              </div>
            </div>
          )}

          {activeTab === "surface" && (
            <div style={styles.fadeIn}>
              <p style={styles.description}>{planet.surface.description}</p>
              <div style={styles.statsGrid}>
                <StatRow label="La rotation" value={planet.details.rotation} color={planet.color} />
                <StatRow label="Période orbitale" value={planet.details.orbitalPeriod} color={planet.color} />
                <StatRow label="Radius" value={planet.details.radius} color={planet.color} />
                <StatRow label="La Température" value={planet.details.temperature} color={planet.color} />
              </div>
            </div>
          )}

          {activeTab === "sound" && (
            <div style={styles.fadeIn}>
              <p style={styles.description}>{planet.sound.description}</p>
              {planet.sound.audioUrl ? (
                <div style={styles.audioPlayer}>
                  <audio
                    ref={audioRef}
                    src={planet.sound.audioUrl}
                    onTimeUpdate={handleTimeUpdate}
                    onEnded={() => {
                      setIsPlaying(false);
                      setProgress(0);
                    }}
                  />
                  <button
                    type="button"
                    onClick={togglePlay}
                    style={styles.playBtn}
                  >
                    {isPlaying ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                        <rect x="6" y="4" width="4" height="16" />
                        <rect x="14" y="4" width="4" height="16" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                        <polygon points="5,3 19,12 5,21" />
                      </svg>
                    )}
                  </button>
                  <div style={styles.progressBarContainer}>
                    <div
                      style={{
                        ...styles.progressBar,
                        width: `${progress}%`,
                        background: planet.color,
                      }}
                    />
                  </div>
                  <span style={styles.timeText}>
                    {currentTime} / {duration}
                  </span>
                </div>
              ) : (
                <div style={styles.audioPlayer}>
                  <button type="button" style={styles.playBtn} disabled>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff44">
                      <polygon points="5,3 19,12 5,21" />
                    </svg>
                  </button>
                  <div style={styles.progressBarContainer}>
                    <div style={{ ...styles.progressBar, width: "0%", background: planet.color }} />
                  </div>
                  <span style={styles.timeText}>0:00 / 0:10</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(1rem);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes floatPlanet {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-0.5rem); }
        }

        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </div>
  );
};

/* ───────────────────────────────────────────
   STAT ROW
   ─────────────────────────────────────────── */
const StatRow = ({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) => (
  <div style={styles.statRow}>
    <span style={styles.statLabel}>{label}</span>
    <span style={{ ...styles.statValue, color }}>{value}</span>
  </div>
);

/* ───────────────────────────────────────────
   STYLES
   ─────────────────────────────────────────── */
const styles: Record<string, React.CSSProperties> = {
  container: {
    width: "100%",
    minHeight: "100vh",
    background: "linear-gradient(180deg, #06060f 0%, #0a0a1a 40%, #080816 100%)",
    color: "#fff",
    fontFamily: "'Outfit', sans-serif",
    position: "relative",
    overflow: "hidden",
    padding: "3rem 3rem",
  },
  notFound: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    gap: "1.5rem",
  },
  backBtn: {
    background: "none",
    border: "1px solid #ffffff22",
    color: "#fff",
    padding: "0.75rem 1.75rem",
    borderRadius: "0.5rem",
    cursor: "pointer",
    fontFamily: "'Outfit', sans-serif",
    fontSize: "0.875rem",
    transition: "all 0.3s",
  },
  backLink: {
    background: "none",
    border: "none",
    color: "#ffffff55",
    fontFamily: "'Outfit', sans-serif",
    fontSize: "0.8125rem",
    cursor: "pointer",
    letterSpacing: "0.03rem",
    transition: "color 0.3s",
    marginBottom: "1.5rem",
  },
  tabNav: {
    display: "flex",
    justifyContent: "center",
    gap: "0.5rem",
    marginBottom: "3rem",
    flexWrap: "wrap" as const,
  },
  tabBtn: {
    background: "none",
    border: "none",
    fontFamily: "'Outfit', sans-serif",
    fontSize: "0.8125rem",
    letterSpacing: "0.03rem",
    cursor: "pointer",
    padding: "0.625rem 1.25rem",
    transition: "all 0.3s",
  },
  content: {
    maxWidth: "34rem",
    margin: "0 auto",
    padding: "0 1.5rem 3rem",
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
  },
  title: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: "clamp(1.75rem, 5vw, 2.5rem)",
    fontWeight: 600,
    letterSpacing: "0.06rem",
    margin: "0 0 2rem 0",
    textAlign: "center" as const,
  },
  planetImageWrapper: {
    position: "relative" as const,
    width: "9rem",
    height: "9rem",
    marginBottom: "2.5rem",
    animation: "floatPlanet 4s ease-in-out infinite",
  },
  planetGlow: {
    position: "absolute" as const,
    inset: "-2rem",
    borderRadius: "50%",
    filter: "blur(1.25rem)",
  },
  planetImage: {
    width: "9rem",
    height: "9rem",
    borderRadius: "50%",
    objectFit: "cover" as const,
    position: "relative" as const,
    zIndex: 1,
  },
  tabContent: {
    width: "100%",
  },
  fadeIn: {
    animation: "fadeInUp 0.4s ease-out",
  },
  description: {
    fontSize: "0.875rem",
    lineHeight: 1.75,
    color: "#ffffffaa",
    textAlign: "center" as const,
    margin: "0 0 3rem 0",
    letterSpacing: "0.01rem",
    padding: "0 1rem",
  },
  statsGrid: {
    width: "100%",
    display: "flex",
    flexDirection: "column" as const,
    gap: "0",
  },
  statRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1.25rem 1.5rem",
    borderTop: "1px solid #ffffff0a",
    background: "linear-gradient(90deg, rgba(255,255,255,0.02) 0%, transparent 100%)",
  },
  statLabel: {
    fontSize: "0.8125rem",
    color: "#ffffff66",
    letterSpacing: "0.02rem",
  },
  statValue: {
    fontSize: "0.875rem",
    fontWeight: 500,
    letterSpacing: "0.03rem",
  },
  audioPlayer: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    background: "rgba(255,255,255,0.04)",
    borderRadius: "0.75rem",
    padding: "1rem 1.5rem",
    border: "1px solid #ffffff0a",
    marginTop: "1rem",
  },
  playBtn: {
    width: "2.5rem",
    height: "2.5rem",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.08)",
    border: "1px solid #ffffff15",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    transition: "all 0.3s",
  },
  progressBarContainer: {
    flex: 1,
    height: "0.25rem",
    background: "rgba(255,255,255,0.08)",
    borderRadius: "0.125rem",
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: "0.125rem",
    transition: "width 0.1s linear",
  },
  timeText: {
    fontSize: "0.75rem",
    color: "#ffffff55",
    fontFamily: "'Outfit', sans-serif",
    letterSpacing: "0.03rem",
    flexShrink: 0,
  },
};

export default SinglePlanetContent;