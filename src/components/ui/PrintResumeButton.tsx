"use client";

import React from "react";
import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold text-black uppercase transition-transform hover:scale-[1.02]"
    >
      <Printer className="h-3.5 w-3.5" />
      <span>Print / Save PDF</span>
    </button>
  );
}
