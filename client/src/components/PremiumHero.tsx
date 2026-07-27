import { Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PremiumHero() {
  return (
    <div className="relative overflow-hidden rounded-3xl mb-8">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent opacity-80"></div>
      
      {/* Animated elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/30 to-transparent rounded-full blur-3xl opacity-30 animate-float"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-accent/20 to-transparent rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>

      {/* Content */}
      <div className="relative z-10 p-8 md:p-12 backdrop-blur-sm">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={20} className="text-cyan-400" />
            <span className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">AI-Powered Intelligence</span>
          </div>

          <h1 className="font-sora font-700 text-4xl md:text-5xl text-foreground mb-4 leading-tight">
            Warehouse Operations
            <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Reimagined
            </span>
          </h1>

          <p className="text-lg text-muted-foreground mb-6 max-w-xl">
            Real-time demand forecasting, intelligent dispatch optimization, and predictive stock management powered by advanced AI algorithms.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50 text-white font-semibold flex items-center gap-2 h-12 px-6">
              Start Optimization
              <ArrowRight size={18} />
            </Button>
            <Button variant="outline" className="h-12 px-6 border-white/20 hover:bg-white/5">
              View Documentation
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10">
            <div>
              <p className="text-2xl font-sora font-700 text-foreground">94.2%</p>
              <p className="text-xs text-muted-foreground mt-1">Forecast Accuracy</p>
            </div>
            <div>
              <p className="text-2xl font-sora font-700 text-foreground">18%</p>
              <p className="text-xs text-muted-foreground mt-1">Efficiency Gain</p>
            </div>
            <div>
              <p className="text-2xl font-sora font-700 text-foreground">98.5%</p>
              <p className="text-xs text-muted-foreground mt-1">Stockout Prevention</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
