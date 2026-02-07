import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface SectionIntroProps {
  onNext: () => void;
  hasInteractedWithCandle: boolean;
  toggleCandle: () => void;
}

export function SectionIntro({ onNext, hasInteractedWithCandle, toggleCandle }: SectionIntroProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-8 animate-in fade-in duration-1000">
        <Card className="bg-card/80 backdrop-blur-sm border-cherry/30 p-8 md:p-12 text-center space-y-6">
          {/* Munchkin cat with vampire cape */}
          <div className="flex justify-center mb-6">
            <div className="relative animate-float">
              <img 
                src="/assets/generated/cat-vampire-cape.dim_1024x1024.png" 
                alt="Adorable munchkin cat in vampire cape"
                className="w-48 h-48 md:w-64 md:h-64 object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-cherry tracking-wide">
            A Night to Remember
          </h1>
          
          <p className="text-lg md:text-xl text-foreground/90 leading-relaxed max-w-2xl mx-auto">
            In the velvet darkness, where shadows dance and hearts whisper secrets, 
            I have something special to ask you...
          </p>

          {/* Interactive candle */}
          <div className="py-8">
            <button
              onClick={toggleCandle}
              className="group relative inline-block transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-cherry rounded-full"
              aria-label="Toggle candle flame"
            >
              <div className={`w-16 h-20 relative ${hasInteractedWithCandle ? 'animate-flicker' : ''}`}>
                <div className="absolute inset-0 bg-gradient-to-t from-cherry to-velvet rounded-t-full opacity-80" />
                {hasInteractedWithCandle && (
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-8 h-12 bg-gradient-to-t from-cherry via-velvet to-transparent rounded-full animate-flicker" />
                )}
              </div>
              <p className="text-sm text-muted-foreground mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {hasInteractedWithCandle ? 'Click to dim' : 'Light the candle'}
              </p>
            </button>
          </div>

          <Button 
            onClick={onNext}
            size="lg"
            className="bg-cherry hover:bg-cherry/90 text-primary-foreground font-semibold px-8 py-6 text-lg glow-cherry transition-all hover:glow-cherry-strong"
          >
            Begin Our Story
          </Button>
        </Card>
      </div>
    </div>
  );
}
