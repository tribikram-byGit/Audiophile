"use client";

import { useEffect, useRef, useState } from "react";

function PlayIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M8 5.5v13l11-6.5L8 5.5Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M7 5.5h3v13H7zm7 0h3v13h-3z" />
    </svg>
  );
}

function VolumeIcon({ muted, volume }) {
  if (muted || volume === 0) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9v6h3.2L11 19V5L7.2 9H4Z" fill="currentColor" stroke="none" />
        <path d="m15 9 5 6m0-6-5 6" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9v6h3.2L11 19V5L7.2 9H4Z" fill="currentColor" stroke="none" />
      {volume < 0.5 ? (
        <path d="M15 10a3 3 0 0 1 0 4" />
      ) : (
        <>
          <path d="M15 9a4 4 0 0 1 0 6" />
          <path d="M18.5 6.5a7 7 0 0 1 0 11" />
        </>
      )}
    </svg>
  );
}

export default function AudioPlayer({
  station,
  shouldPlay,
  onPlayHandled,
}) {
  const audioRef = useRef(null);
  const isSwitchingRef = useRef(false);
  const playRequestRef = useRef(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [error, setError] = useState("");

  /*
   * Load and play a station when the user selects one.
   */
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || !station || !shouldPlay) {
      return;
    }

    const streamUrl = station.url_resolved || station.url;

    if (!streamUrl) {
      setError("This station has no stream URL.");
      setIsPlaying(false);
      setIsLoading(false);
      onPlayHandled?.();
      return;
    }

    const requestId = ++playRequestRef.current;
    setError("");
    setIsLoading(true);
    isSwitchingRef.current = true;

    // Setting src and calling play() switches streams without an extra pause gap.
    audio.src = streamUrl;
    const playPromise = audio.play();

    playPromise
      .then(() => {
        if (playRequestRef.current !== requestId) return;
        setIsPlaying(true);
        setIsLoading(false);
      })
      .catch((err) => {
        if (playRequestRef.current !== requestId) return;
        // AbortError happens when a newer station selection interrupts this one.
        if (err?.name === "AbortError") {
          return;
        }
        console.error("Playback error:", err);
        setIsPlaying(false);
        setIsLoading(false);
        setError("Click Play to start this station.");
      })
      .finally(() => {
        if (playRequestRef.current === requestId) {
          isSwitchingRef.current = false;
          onPlayHandled?.();
        }
      });
  }, [station, shouldPlay, onPlayHandled]);

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio || !station) return;

    if (audio.paused) {
      setIsLoading(true);
      setError("");

      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsLoading(false);
        })
        .catch((err) => {
          console.error("Playback error:", err);
          setIsPlaying(false);
          setIsLoading(false);
          setError("Unable to play this station.");
        });
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }

  function toggleMute() {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  }

  function handleVolumeChange(event) {
    const newVolume = Number(event.target.value);
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = newVolume;

    if (newVolume > 0 && audio.muted) {
      audio.muted = false;
      setIsMuted(false);
    }

    if (newVolume === 0) {
      audio.muted = true;
      setIsMuted(true);
    }

    setVolume(newVolume);
  }

  function handleLoadStart() {
    setIsLoading(true);
    setError("");
  }

  function handleCanPlay() {
    setIsLoading(false);
  }

  function handlePlaying() {
    setIsPlaying(true);
    setIsLoading(false);
    setError("");
  }

  function handleWaiting() {
    if (isPlaying) {
      setIsLoading(true);
    }
  }

  function handlePause() {
    if (isSwitchingRef.current) {
      return;
    }
    setIsPlaying(false);
  }

  function handleEnded() {
    setIsPlaying(false);
    setIsLoading(false);
  }

  function handleError() {
    setIsPlaying(false);
    setIsLoading(false);
    setError("The radio stream could not be played.");
  }

  if (!station) {
    return null;
  }

  const stationName = station.name || "Unknown Station";

  return (
    <aside
      aria-label="Audio player"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border-subtle)] bg-[var(--player-bg)] text-[var(--player-text)] shadow-[var(--shadow-heavy)] backdrop-blur-md"
    >
      {error && (
        <div
          role="alert"
          className="border-b border-[#f3727f]/30 bg-[#f3727f]/15 px-4 py-1.5 text-center text-xs font-medium text-[#f3727f]"
        >
          {error}
        </div>
      )}

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Station Info */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white/10">
            {station.favicon ? (
              <img
                src={station.favicon}
                alt={`${stationName} logo`}
                className="h-full w-full object-contain p-0.5"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <span aria-hidden="true" className="text-xl">
                📻
              </span>
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${
                  error
                    ? "bg-[#f3727f]"
                    : isPlaying
                      ? "animate-pulse bg-[var(--accent)]"
                      : isLoading
                        ? "animate-pulse bg-[#ffa42b]"
                        : "bg-[var(--player-muted)]"
                }`}
              />
              <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[var(--player-muted)]">
                {error
                  ? "Error"
                  : isLoading
                    ? "Connecting"
                    : isPlaying
                      ? "Live"
                      : "Ready"}
              </span>
            </div>
            <p className="truncate text-sm font-bold text-[var(--player-text)]">
              {stationName}
            </p>
            {station.country && (
              <p className="truncate text-xs text-[var(--player-muted)]">
                {station.country}
              </p>
            )}
          </div>
        </div>

        {/* Center: Play/Pause */}
        <div className="flex shrink-0 items-center justify-center">
          <button
            type="button"
            onClick={togglePlay}
            disabled={isLoading}
            aria-label={isPlaying ? `Pause ${stationName}` : `Play ${stationName}`}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-text)] shadow-[var(--shadow-medium)] transition hover:scale-105 hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? (
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-[var(--accent-text)]/30 border-t-[var(--accent-text)]" />
            ) : isPlaying ? (
              <PauseIcon />
            ) : (
              <span className="ml-0.5">
                <PlayIcon />
              </span>
            )}
          </button>
        </div>

        {/* Right: Volume */}
        <div className="hidden flex-1 items-center justify-end gap-2.5 sm:flex">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute audio" : "Mute audio"}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--player-text)] transition hover:bg-white/10"
          >
            <VolumeIcon muted={isMuted} volume={volume} />
          </button>

          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            aria-label="Volume"
            className="h-1.5 w-24 cursor-pointer accent-[var(--accent)] md:w-28"
          />

          <span className="w-9 text-right text-xs font-medium text-[var(--player-muted)]">
            {Math.round((isMuted ? 0 : volume) * 100)}%
          </span>
        </div>
      </div>

      <audio
        ref={audioRef}
        preload="none"
        onLoadStart={handleLoadStart}
        onCanPlay={handleCanPlay}
        onPlaying={handlePlaying}
        onWaiting={handleWaiting}
        onEnded={handleEnded}
        onPause={handlePause}
        onError={handleError}
      />
    </aside>
  );
}
