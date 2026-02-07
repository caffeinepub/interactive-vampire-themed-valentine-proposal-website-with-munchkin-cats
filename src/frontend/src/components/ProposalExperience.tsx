import { useProposalFlow } from '../hooks/useProposalFlow';
import { SectionIntro } from './sections/SectionIntro';
import { SectionStory } from './sections/SectionStory';
import { SectionKeepsakes } from './sections/SectionKeepsakes';
import { SectionProposal } from './sections/SectionProposal';
import { CompletionView } from './CompletionView';
import { AmbientEffects } from './AmbientEffects';

export function ProposalExperience() {
  const flow = useProposalFlow();

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: 'url(/assets/generated/bg-velvet-candle.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-deep-black/80 via-deep-black/60 to-deep-black/90" />
      </div>

      {/* Ambient Effects */}
      <AmbientEffects />

      {/* Content */}
      <div className="relative z-10">
        {flow.state.currentSection === 'intro' && (
          <SectionIntro 
            onNext={() => flow.goToSection('story')}
            hasInteractedWithCandle={flow.state.hasInteractedWithCandle}
            toggleCandle={flow.toggleCandle}
          />
        )}
        
        {flow.state.currentSection === 'story' && (
          <SectionStory 
            onNext={() => flow.goToSection('keepsakes')}
            storyChoice={flow.state.storyChoice}
            setStoryChoice={flow.setStoryChoice}
          />
        )}
        
        {flow.state.currentSection === 'keepsakes' && (
          <SectionKeepsakes 
            onNext={() => flow.goToSection('proposal')}
            arrangement={flow.state.keepsakeArrangement}
            rearrange={flow.rearrangeKeepsakes}
          />
        )}
        
        {flow.state.currentSection === 'proposal' && (
          <SectionProposal 
            onResponse={flow.handleProposalResponse}
            attempts={flow.state.proposalAttempts}
          />
        )}
        
        {flow.state.currentSection === 'completion' && (
          <CompletionView onReplay={flow.reset} />
        )}
      </div>

      {/* Divider ornament between sections */}
      {flow.state.currentSection !== 'intro' && flow.state.currentSection !== 'completion' && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20 opacity-30 pointer-events-none">
          <img 
            src="/assets/generated/divider-ornament.dim_1600x200.png" 
            alt="" 
            className="h-12 w-auto"
          />
        </div>
      )}
    </div>
  );
}
