import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface SectionKeepsakesProps {
  onNext: () => void;
  arrangement: number[];
  rearrange: (newArrangement: number[]) => void;
}

const KEEPSAKES = [
  { id: 0, emoji: '🌹', label: 'Eternal Rose' },
  { id: 1, emoji: '🦇', label: 'Night Companion' },
  { id: 2, emoji: '💝', label: 'Beating Heart' },
];

export function SectionKeepsakes({ onNext, arrangement, rearrange }: SectionKeepsakesProps) {
  const [selectedKeepsake, setSelectedKeepsake] = useState<number | null>(null);

  const handleKeepsakeClick = (index: number) => {
    if (selectedKeepsake === null) {
      setSelectedKeepsake(index);
    } else {
      const newArrangement = [...arrangement];
      [newArrangement[selectedKeepsake], newArrangement[index]] = 
        [newArrangement[index], newArrangement[selectedKeepsake]];
      rearrange(newArrangement);
      setSelectedKeepsake(null);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-8 animate-in fade-in duration-1000">
        <Card className="bg-card/80 backdrop-blur-sm border-cherry/30 p-8 md:p-12 space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-cherry tracking-wide">
              Treasured Moments
            </h2>
            <p className="text-lg text-foreground/90 leading-relaxed max-w-2xl mx-auto">
              These keepsakes hold the essence of our time together. 
              Arrange them as you wish, each one precious in its own way.
            </p>
          </div>

          {/* Munchkin cat with heart */}
          <div className="flex justify-center py-6">
            <div className="relative">
              <img 
                src="/assets/generated/cat-heart-gothic.dim_1024x1024.png" 
                alt="Adorable munchkin cat with gothic heart"
                className="w-48 h-48 md:w-56 md:h-56 object-contain drop-shadow-2xl animate-heartbeat"
              />
            </div>
          </div>

          {/* Interactive keepsakes */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
            {arrangement.map((keepsakeId, index) => {
              const keepsake = KEEPSAKES[keepsakeId];
              const isSelected = selectedKeepsake === index;
              
              return (
                <button
                  key={index}
                  onClick={() => handleKeepsakeClick(index)}
                  className={`group relative p-8 rounded-lg border-2 transition-all duration-300 ${
                    isSelected 
                      ? 'border-cherry bg-cherry/20 scale-110 glow-cherry' 
                      : 'border-cherry/30 bg-secondary/50 hover:border-cherry hover:bg-secondary/70 hover:scale-105'
                  }`}
                >
                  <div className="space-y-3 text-center">
                    <div className="text-5xl md:text-6xl transform group-hover:scale-110 transition-transform">
                      {keepsake.emoji}
                    </div>
                    <p className="text-sm font-medium text-foreground/80">
                      {keepsake.label}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <p className="text-center text-sm text-muted-foreground">
            {selectedKeepsake !== null 
              ? 'Click another keepsake to swap positions' 
              : 'Click any keepsake to rearrange them'}
          </p>

          <div className="flex justify-center pt-4">
            <Button 
              onClick={onNext}
              size="lg"
              className="bg-cherry hover:bg-cherry/90 text-primary-foreground font-semibold px-8 py-6 text-lg glow-cherry transition-all hover:glow-cherry-strong"
            >
              Ready for the Question
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
