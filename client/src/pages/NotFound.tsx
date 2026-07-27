import { AlertCircle, Home } from "lucide-react";
import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0b1326]">
      <div className="w-full max-w-lg mx-4 p-8 rounded-xl bg-slate-900/80 border border-white/10 backdrop-blur-sm text-center">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-red-500/20 rounded-full animate-pulse" />
            <AlertCircle className="relative h-16 w-16 text-red-400" />
          </div>
        </div>

        <h1 className="text-5xl font-extrabold text-white font-mono mb-2">404</h1>
        <h2 className="text-lg font-semibold text-gray-300 mb-4">Page Not Found</h2>
        <p className="text-sm text-gray-400 mb-8 leading-relaxed">
          The requested resource could not be located in the system.
        </p>

        <button
          onClick={() => setLocation("/")}
          className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(59,130,246,0.4)] inline-flex items-center gap-2"
        >
          <Home className="w-4 h-4" />
          Return to Command Center
        </button>
      </div>
    </div>
  );
}
