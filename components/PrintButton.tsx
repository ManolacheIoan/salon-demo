"use client";
import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-primary no-print">
      <Printer aria-hidden="true" className="size-4" strokeWidth={1.5} /> Descarcă / printează (PDF)
    </button>
  );
}
