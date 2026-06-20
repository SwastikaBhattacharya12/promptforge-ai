"use client";

import React from "react";
import CinematicBackground from "./CinematicBackground";

export default function LayeredBackground() {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden z-0 bg-[#F8F5EF]">
      {/* Renders corner glows, volumetric ribbons, traveling particles, dust, spotlight and paper grain */}
      <CinematicBackground />
    </div>
  );
}
