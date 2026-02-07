import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heart } from 'lucide-react';

interface CompletionViewProps {
  onReplay: () => void;
}

export function CompletionView({ onReplay }: CompletionViewProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-8 animate-in fade-in duration-1000">
        <Card className="bg-card/80 backdrop-blur-sm border-cherry/30 p-8 md:p-12 space-y-8 text-center">
          <div className="flex justify-center">
            <Heart className="w-24 h-24 text-cherry fill-cherry animate-heartbeat" />
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold text-cherry tracking-wide leading-tight">
              Forever Yours
            </h2>
            
            <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed max-w-2xl mx-auto">
              In this moment, under the velvet sky, our hearts have become one. 
              Like the eternal night embraces the stars, I will cherish you always.
            </p>

            <p className="text-lg md:text-xl text-velvet leading-relaxed max-w-2xl mx-auto italic">
              Thank you for saying yes to our beautiful, twisted, adorable forever.
            </p>
          </div>

          {/* Munchkin cats celebration */}
          <div className="flex justify-center gap-8 py-8">
            <div className="animate-float">
              <img 
                src="/assets/generated/cat-vampire-cape.dim_1024x1024.png" 
                alt="Celebrating munchkin cat"
                className="w-32 h-32 object-contain drop-shadow-2xl"
              />
            </div>
            <div className="animate-float" style={{ animationDelay: '0.5s' }}>
              <img 
                src="/assets/generated/cat-heart-gothic.dim_1024x1024.png" 
                alt="Celebrating munchkin cat with heart"
                className="w-32 h-32 object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          <div className="flex justify-center pt-4">
            <Button 
              onClick={onReplay}
              size="lg"
              variant="outline"
              className="border-cherry/50 text-cherry hover:bg-cherry/10 font-semibold px-8 py-6 text-lg"
            >
              Experience Again
            </Button>
          </div>

          <footer className="pt-8 text-sm text-muted-foreground border-t border-cherry/20 mt-8">
            © 2026. Built with <Heart className="inline w-4 h-4 text-cherry fill-cherry" /> using{' '}
            <a 
              href="https://caffeine.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-cherry hover:underline"
            >
              caffeine.ai
            </a>
          </footer>
        </Card>
      </div>
    </div>
  );
}
