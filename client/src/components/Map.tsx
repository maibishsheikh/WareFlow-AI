import React from "react";
import { cn } from "@/lib/utils";
import { Navigation } from "lucide-react";

interface MapViewProps {
  className?: string;
  initialCenter?: { lat: number; lng: number };
  initialZoom?: number;
  onMapReady?: (map: unknown) => void;
}

export function MapView({
  className,
  initialCenter = { lat: 37.7749, lng: -122.4194 },
  initialZoom = 12,
  onMapReady: _onMapReady,
}: MapViewProps) {
  return (
    <div className={cn("w-full h-[400px] rounded-xl bg-slate-950 border border-white/10 flex flex-col items-center justify-center relative overflow-hidden", className)}>
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <Navigation className="w-8 h-8 text-blue-400 animate-bounce mb-2" />
      <span className="font-mono text-xs font-bold text-gray-300 uppercase">Live Route Tracking Map</span>
      <span className="font-mono text-[10px] text-gray-500 mt-1">Coordinates: {initialCenter.lat.toFixed(4)}, {initialCenter.lng.toFixed(4)} • Zoom: {initialZoom}x</span>
    </div>
  );
}
