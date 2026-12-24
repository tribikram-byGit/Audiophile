"use client";

import StationCard from "./StationCard";

export default function StationList({ stations, onPlay, currentStation }) {
  if (!stations || stations.length === 0) {
    return (
      <div className="rounded-lg bg-[var(--surface)] p-8 text-center">
        <p className="text-sm font-medium text-[var(--muted)]">
          No radio stations found.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {stations.map((station) => (
        <StationCard
          key={station.stationuuid}
          station={station}
          onPlay={onPlay}
          isActive={currentStation?.stationuuid === station.stationuuid}
        />
      ))}
    </div>
  );
}
