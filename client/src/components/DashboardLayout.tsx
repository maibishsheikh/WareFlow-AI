import { useState } from 'react';
import { Menu, X, Bell, Settings, LogOut, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { label: 'Command Center', icon: '📊', href: '/', id: 'home' },
    { label: 'Inventory', icon: '📦', href: '/inventory', id: 'inventory' },
    { label: 'Dispatch Board', icon: '🚚', href: '/dispatch', id: 'dispatch' },
    { label: 'Forecasting', icon: '📈', href: '/forecasting', id: 'forecasting' },
    { label: 'Risk Timeline', icon: '⚠️', href: '/risk', id: 'risk' },
    { label: 'Automation', icon: '⚙️', href: '/automation', id: 'automation' },
  ];

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 h-screen bg-sidebar text-sidebar-foreground transition-all duration-300 z-40',
          sidebarOpen ? 'w-64' : 'w-20'
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center text-white font-bold text-lg">
              W
            </div>
            {sidebarOpen && <span className="font-sora font-700 text-sm">WareFlow</span>}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                'text-sidebar-foreground'
              )}
            >
              <span className="text-xl">{item.icon}</span>
              {sidebarOpen && <span>{item.label}</span>}
            </a>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border p-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center py-2 hover:bg-sidebar-accent rounded-lg transition-colors"
            title={sidebarOpen ? 'Collapse' : 'Expand'}
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className={cn('flex-1 flex flex-col transition-all duration-300', sidebarOpen ? 'ml-64' : 'ml-20')}>
        {/* Header */}
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-muted rounded-lg transition-colors lg:hidden"
            >
              <Menu size={20} />
            </button>
            <h1 className="font-sora font-700 text-xl text-foreground hidden sm:block">WareFlow AI</h1>
          </div>

          {/* Header Actions */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="hidden md:flex items-center gap-2 bg-muted px-3 py-2 rounded-lg">
              <span className="text-muted-foreground">🔍</span>
              <input
                type="text"
                placeholder="Search SKUs, orders..."
                className="bg-transparent outline-none text-sm w-48 placeholder-muted-foreground"
              />
            </div>

            {/* Alerts */}
            <button className="relative p-2 hover:bg-muted rounded-lg transition-colors">
              <Bell size={20} className="text-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
            </button>

            {/* Settings */}
            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
              <Settings size={20} className="text-foreground" />
            </button>

            {/* User Menu */}
            <div className="flex items-center gap-2 pl-4 border-l border-border">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-500 text-foreground">Warehouse Ops</p>
                <p className="text-xs text-muted-foreground">Admin</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                W
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
