import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'wouter';
import {
  Menu,
  X,
  Bell,
  Search,
  Zap,
  Activity,
  Cpu,
  BarChart3,
  Truck,
  Package,
  AlertTriangle,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { toast } from 'sonner';

interface IndustrialLayoutProps {
  children: React.ReactNode;
}

export default function IndustrialLayout({ children }: IndustrialLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTime, setCurrentTime] = useState('');
  const [location] = useLocation();

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }) + ' UTC'
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard shortcut listener for Ctrl+K search modal & Escape to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen]);

  const navItems = [
    { label: 'Command Center', href: '/', icon: <BarChart3 size={18} aria-hidden="true" /> },
    { label: 'Inventory Matrix', href: '/inventory', icon: <Package size={18} aria-hidden="true" /> },
    { label: 'Dispatch Engine', href: '/dispatch', icon: <Truck size={18} aria-hidden="true" /> },
    { label: 'Demand Forecasting', href: '/forecasting', icon: <Activity size={18} aria-hidden="true" /> },
    { label: 'Stockout Exceptions', href: '/risk', icon: <AlertTriangle size={18} aria-hidden="true" />, badge: 3 },
  ];

  const handleResetData = async () => {
    try {
      const res = await fetch('/api/reset', { method: 'POST' });
      if (res.ok) {
        toast.success('System State Reset', {
          description: 'Restored initial warehouse inventory, active routes, and demand baseline.',
        });
        setTimeout(() => window.location.reload(), 800);
      }
    } catch {
      toast.error('Reset Failed');
    }
  };

  return (
    <div className="bg-[#0b1326] text-[#dae2fd] min-h-screen font-sans flex flex-col">
      {/* Top Header Navbar */}
      <header className="sticky top-0 z-50 h-16 bg-[#0b1326]/90 backdrop-blur-md border-b border-white/10 px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label={sidebarOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={sidebarOpen}
            className="md:hidden p-2 rounded-lg hover:bg-slate-800 text-gray-300 transition-colors focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <Link href="/" className="flex items-center gap-2.5 group focus-visible:outline-none">
            <div className="w-9 h-9 rounded-lg bg-blue-600/20 border border-blue-400/40 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)]">
              <Cpu className="w-5 h-5 animate-pulse" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-wider text-white font-mono uppercase">
                  WAREFLOW<span className="text-blue-400">.AI</span>
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] font-mono font-bold bg-blue-500/10 text-blue-300 border border-blue-500/30 rounded">
                  v2.4 PRO
                </span>
              </div>
              <span className="hidden sm:block text-[10px] font-mono text-gray-400 -mt-1">
                Industrial Intelligence Platform
              </span>
            </div>
          </Link>
        </div>

        {/* Global Quick Search Button */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Open global SKU search modal (Ctrl + K)"
            className="w-full flex items-center justify-between px-3.5 py-2 rounded-lg bg-[#0f172a] border border-white/10 hover:border-white/20 text-gray-400 text-xs font-mono transition-all focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-gray-400" aria-hidden="true" />
              <span>Search SKU-1001, Truck TR-402, or action...</span>
            </div>
            <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-800 border border-white/10 rounded text-gray-300">
              Ctrl K
            </kbd>
          </button>
        </div>

        {/* Header Right Status & Controls */}
        <div className="flex items-center gap-3">
          <div
            role="status"
            aria-label="System status telemetry"
            className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-white/10 text-xs font-mono"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" aria-hidden="true" />
            <span className="text-gray-300 font-semibold">Engine Online</span>
            <span className="text-gray-500" aria-hidden="true">|</span>
            <span className="text-blue-300">{currentTime}</span>
          </div>

          <button
            onClick={handleResetData}
            title="Reset system state to default demo dataset"
            aria-label="Reset system state to default demo dataset"
            className="p-2 sm:px-3 sm:py-2 rounded-lg bg-slate-900 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all text-xs font-mono flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Reset Demo</span>
          </button>

          <button
            onClick={() => toast.info('System Notifications', { description: 'All 4 dispatch waves operating normally.' })}
            aria-label="View system notifications"
            className="p-2 rounded-lg bg-slate-900 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all relative focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <Bell size={18} aria-hidden="true" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          </button>
        </div>
      </header>

      {/* Main Layout Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Mobile Navigation Backdrop */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs md:hidden"
            aria-hidden="true"
          />
        )}

        {/* Sidebar Navigation */}
        <aside
          aria-label="Sidebar Navigation"
          className={`fixed md:sticky top-16 left-0 z-40 h-[calc(100vh-64px)] w-64 bg-[#171f33] border-r border-white/10 flex flex-col justify-between transition-transform duration-300 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
          }`}
        >
          <div className="p-4 space-y-6 overflow-y-auto thin-scrollbar">
            {/* System Node Telemetry */}
            <div className="p-3 rounded-xl bg-slate-900/80 border border-white/5 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-gray-400">FACILITY NODE:</span>
                <span className="text-blue-400 font-bold">ALPHA-NORTH</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-gray-400">PYTHON FASTAPI:</span>
                <span className="text-emerald-400 font-bold">PORT 8000</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-gray-400">WEBSOCKET:</span>
                <span className="text-emerald-400 font-bold">CONNECTED</span>
              </div>
            </div>

            {/* Nav Links */}
            <nav aria-label="Main Navigation Menu" className="space-y-1">
              <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400 px-3 mb-2">
                Operations Menu
              </div>
              {navItems.map((item) => {
                const isActive = location === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between px-3.5 py-3 rounded-xl transition-all font-mono text-xs font-bold uppercase tracking-wider focus-visible:ring-2 focus-visible:ring-blue-400 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)] border border-blue-400/50'
                        : 'text-gray-400 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-red-500 text-white animate-pulse">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-white/10 bg-[#0f172a]/60 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-gray-400">
              <span>DB Sync Status:</span>
              <span className="text-emerald-400 flex items-center gap-1 font-bold">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" /> In-Memory
              </span>
            </div>

            <Link
              href="/"
              className="w-full py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0.3)] focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Zap size={14} aria-hidden="true" />
              COMMAND CENTER
            </Link>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto thin-scrollbar p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto w-full">
          {children}
        </main>
      </div>

      {/* Quick Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Global Search Modal"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
        >
          <div className="w-full max-w-xl bg-slate-900 border border-white/20 rounded-xl overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-white/10 flex items-center gap-3">
              <Search className="w-5 h-5 text-blue-400" aria-hidden="true" />
              <input
                type="text"
                autoFocus
                aria-label="Search query input"
                placeholder="Search SKU, Warehouse Zone, Route, or Command..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent outline-none text-white font-mono text-sm placeholder-gray-500 focus-visible:ring-0"
              />
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search modal"
                className="p-1 rounded hover:bg-slate-800 text-gray-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-4 space-y-2 max-h-72 overflow-y-auto font-mono text-xs text-gray-300">
              <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Suggested SKU Queries</div>
              <Link href="/inventory" onClick={() => setSearchOpen(false)} className="block p-2.5 rounded bg-slate-800/60 hover:bg-blue-600/30 flex justify-between">
                <span>SKU-1001 (Eco Solar Battery)</span>
                <span className="text-emerald-400">Zone A • 420 in stock</span>
              </Link>
              <Link href="/inventory" onClick={() => setSearchOpen(false)} className="block p-2.5 rounded bg-slate-800/60 hover:bg-blue-600/30 flex justify-between">
                <span>SKU-1002 (HVAC Controller Unit)</span>
                <span className="text-red-400 font-bold">Stockout Risk: HIGH</span>
              </Link>

              <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold pt-2">Quick Navigation</div>
              <Link href="/dispatch" onClick={() => setSearchOpen(false)} className="block p-2 text-blue-400 hover:underline">
                → Open Dispatch Wave Planner
              </Link>
              <Link href="/forecasting" onClick={() => setSearchOpen(false)} className="block p-2 text-blue-400 hover:underline">
                → View AI Demand Forecast Curves
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
