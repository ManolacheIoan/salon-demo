"use client";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { firma } from "@/content/site";

/** Hartă Google Maps încărcată doar la cerere (fără cookie-uri terțe la prima vizită). */
export function MapEmbed() {
  const [on, setOn] = useState(false);
  const { lat, lng } = firma.harta;
  if (on) {
    return (
      <iframe
        title={`Hartă: ${firma.adresa} (punct generic)`}
        src={`https://www.google.com/maps?q=${lat},${lng}&z=15&output=embed`}
        className="h-full min-h-[22rem] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }
  return (
    <div className="grain relative flex h-full min-h-[22rem] items-center justify-center overflow-hidden bg-surface">
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full text-line">
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M-20 120c120 20 200-40 320-10s220 60 320 20" /><path d="M-20 260c140-30 220 30 340 10s200-50 300-20" />
          <path d="M140-20c-10 120 30 220 10 440" /><path d="M380-20c20 140-20 260 0 440" />
          <path d="M-20 330c200 10 400-60 640-20" strokeWidth="14" opacity=".55" />
          <path d="M60 40l120 90M300 170l140 120M420 60l120 60" />
        </g>
      </svg>
      <div className="relative flex flex-col items-center px-6 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-btn text-btn-ink shadow-lg"><MapPin aria-hidden="true" className="size-6" strokeWidth={1.5} /></span>
        <p className="mt-4 font-medium">{firma.adresa} <span className="ex">[exemplu]</span></p>
        <button type="button" onClick={() => setOn(true)} className="btn btn-ghost mt-5 bg-bg">Încarcă harta Google</button>
        <p className="mt-3 max-w-xs text-xs text-muted">Harta se încarcă de la Google doar dacă apeși butonul.</p>
      </div>
    </div>
  );
}
