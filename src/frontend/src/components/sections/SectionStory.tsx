import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface SectionStoryProps {
  onNext: () => void;
  storyChoice: 'moonlight' | 'library' | null;
  setStoryChoice: (choice: 'moonlight' | 'library') => void;
}

const STORY_CONTENT = {
  moonlight: {
    title: 'Under the Moonlight',
    text: 'Like creatures of the night, we found each other in the silver glow. Your smile could light up even the darkest corners of my eternal existence. Every moment with you feels like a beautiful eternity I never want to end.',
  },
  library: {
    title: 'In the Ancient Library',
    text: 'Among dusty tomes and forgotten tales, I discovered the greatest story of all: ours. Your laughter echoes through the halls of my heart, more precious than any ancient wisdom. With you, every page turns to a new adventure.',
  },
};

export function SectionStory({ onNext, storyChoice, setStoryChoice }: SectionStoryProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-8 animate-in fade-in duration-1000">
        <Card className="bg-card/80 backdrop-blur-sm border-cherry/30 p-8 md:p-12 space-y-8">
          <h2 className="text-3xl md:text-5xl font-bold text-cherry text-center tracking-wide">
            Our Tale Begins
          </h2>

          {!storyChoice ? (
            <div className="space-y-6">
              <p className="text-lg text-center text-foreground/90 leading-relaxed">
                Where did our story truly begin? Choose the memory that speaks to your heart...
              </p>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <button
                  onClick={() => setStoryChoice('moonlight')}
                  className="group relative overflow-hidden rounded-lg border-2 border-cherry/30 hover:border-cherry transition-all p-6 text-left bg-secondary/50 hover:bg-secondary/70 hover:scale-105 transform duration-300"
                >
                  <div className="space-y-3">
                    <div className="text-4xl">🌙</div>
                    <h3 className="text-xl font-semibold text-cherry">Under the Moonlight</h3>
                    <p className="text-sm text-foreground/80">
                      A night where shadows danced and hearts connected beneath the stars
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => setStoryChoice('library')}
                  className="group relative overflow-hidden rounded-lg border-2 border-cherry/30 hover:border-cherry transition-all p-6 text-left bg-secondary/50 hover:bg-secondary/70 hover:scale-105 transform duration-300"
                >
                  <div className="space-y-3">
                    <div className="text-4xl">📚</div>
                    <h3 className="text-xl font-semibold text-cherry">In the Ancient Library</h3>
                    <p className="text-sm text-foreground/80">
                      Among forgotten tales, we wrote our own story together
                    </p>
                  </div>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-8 animate-in fade-in duration-700">
              <div className="text-center space-y-4">
                <h3 className="text-2xl md:text-3xl font-semibold text-velvet">
                  {STORY_CONTENT[storyChoice].title}
                </h3>
                <p className="text-lg text-foreground/90 leading-relaxed max-w-2xl mx-auto">
                  {STORY_CONTENT[storyChoice].text}
                </p>
              </div>

              {/* Decorative icons */}
              <div className="flex justify-center gap-8 py-6">
                <img 
                  src="/assets/generated/icons-gothic-set.dim_512x512.png" 
                  alt=""
                  className="w-24 h-24 object-contain opacity-60 hover:opacity-100 transition-opacity animate-pulse"
                />
              </div>

              <div className="flex justify-center">
                <Button 
                  onClick={onNext}
                  size="lg"
                  className="bg-cherry hover:bg-cherry/90 text-primary-foreground font-semibold px-8 py-6 text-lg glow-cherry transition-all hover:glow-cherry-strong"
                >
                  Continue the Journey
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
