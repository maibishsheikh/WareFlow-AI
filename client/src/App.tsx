import React, { lazy, Suspense } from "react";
import { Toaster } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { Loader2 } from "lucide-react";

// Lazy-loaded pages for bundle minimization and code-splitting
const Home = lazy(() => import("./pages/Home"));
const Inventory = lazy(() => import("./pages/Inventory"));
const Dispatch = lazy(() => import("./pages/Dispatch"));
const Forecasting = lazy(() => import("./pages/Forecasting"));
const Risk = lazy(() => import("./pages/Risk"));
const NotFound = lazy(() => import("./pages/NotFound"));

function PageLoader() {
  return (
    <div 
      role="status" 
      aria-live="polite" 
      className="min-h-screen bg-[#0b1326] flex flex-col items-center justify-center gap-3 text-[#dae2fd]"
    >
      <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
      <span className="font-mono text-xs font-bold uppercase tracking-widest text-gray-400">
        Loading WareFlow AI Module...
      </span>
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/inventory" component={Inventory} />
        <Route path="/dispatch" component={Dispatch} />
        <Route path="/forecasting" component={Forecasting} />
        <Route path="/risk" component={Risk} />
        <Route path="/404" component={NotFound} />
        {/* Fallback */}
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </ErrorBoundary>
  );
}

export default App;

