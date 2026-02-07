import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface SectionProposalProps {
  onResponse: (accepted: boolean) => void;
  attempts: number;
}

const NO_RESPONSES = [
  'Are you sure? My heart beats only for you...',
  'Perhaps you need a moment to think? I can wait an eternity...',
  'Even the moon waits for the sun. Take your time, my love...',
  'The night is patient, and so am I. But my heart aches...',
];

export function SectionProposal({ onResponse, attempts }: SectionProposalProps) {
  const noResponse = attempts > 0 ? NO_RESPONSES[Math.min(attempts - 1, NO_RESPONSES.length - 1)] : null;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-8 animate-in fade-in duration-1000">
        <Card className="bg-card/80 backdrop-blur-sm border-cherry/30 p-8 md:p-12 space-y-8 text-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold text-cherry tracking-wide leading-tight">
              Will You Be My Valentine?
            </h2>
            
            <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed max-w-2xl mx-auto">
              Through moonlit nights and endless stories, through laughter and whispered secrets, 
              you have become the light in my darkness. 
            </p>

            <p className="text-lg md:text-xl text-velvet leading-relaxed max-w-2xl mx-auto italic">
              Will you share this eternal dance with me?
            </p>
          </div>

          {/* Show playful response after No */}
          {noResponse && (
            <div className="animate-in fade-in duration-500 py-4">
              <p className="text-lg text-cherry/90 italic">
                {noResponse}
              </p>
            </div>
          )}

          {/* Decorative divider */}
          <div className="flex justify-center py-6">
            <img 
              src="/assets/generated/divider-ornament.dim_1600x200.png" 
              alt=""
              className="h-16 w-auto opacity-50"
            />
          </div>

          {/* Yes/No buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-4">
            <Button 
              onClick={() => onResponse(true)}
              size="lg"
              className="bg-cherry hover:bg-cherry/90 text-primary-foreground font-bold px-12 py-8 text-2xl glow-cherry-strong transition-all hover:scale-110 min-w-[200px]"
            >
              Yes, Forever
            </Button>
            
            <Button 
              onClick={() => onResponse(false)}
              size="lg"
              variant="outline"
              className="border-cherry/50 text-cherry hover:bg-cherry/10 font-semibold px-12 py-8 text-xl min-w-[200px]"
            >
              Not Yet
            </Button>
          </div>

          <p className="text-sm text-muted-foreground pt-4">
            Choose with your heart, my dear one
          </p>
        </Card>
      </div>
    </div>
  );
}
