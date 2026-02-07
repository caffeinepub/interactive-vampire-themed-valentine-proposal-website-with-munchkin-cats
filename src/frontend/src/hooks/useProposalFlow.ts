import { useState, useCallback } from 'react';

export type Section = 'intro' | 'story' | 'keepsakes' | 'proposal' | 'completion';

export interface ProposalState {
  currentSection: Section;
  storyChoice: 'moonlight' | 'library' | null;
  hasInteractedWithCandle: boolean;
  keepsakeArrangement: number[];
  proposalAttempts: number;
}

export function useProposalFlow() {
  const [state, setState] = useState<ProposalState>({
    currentSection: 'intro',
    storyChoice: null,
    hasInteractedWithCandle: false,
    keepsakeArrangement: [0, 1, 2],
    proposalAttempts: 0,
  });

  const goToSection = useCallback((section: Section) => {
    setState((prev) => ({ ...prev, currentSection: section }));
  }, []);

  const setStoryChoice = useCallback((choice: 'moonlight' | 'library') => {
    setState((prev) => ({ ...prev, storyChoice: choice }));
  }, []);

  const toggleCandle = useCallback(() => {
    setState((prev) => ({ ...prev, hasInteractedWithCandle: !prev.hasInteractedWithCandle }));
  }, []);

  const rearrangeKeepsakes = useCallback((newArrangement: number[]) => {
    setState((prev) => ({ ...prev, keepsakeArrangement: newArrangement }));
  }, []);

  const handleProposalResponse = useCallback((accepted: boolean) => {
    if (accepted) {
      setState((prev) => ({ ...prev, currentSection: 'completion' }));
    } else {
      setState((prev) => ({ ...prev, proposalAttempts: prev.proposalAttempts + 1 }));
    }
  }, []);

  const reset = useCallback(() => {
    setState({
      currentSection: 'intro',
      storyChoice: null,
      hasInteractedWithCandle: false,
      keepsakeArrangement: [0, 1, 2],
      proposalAttempts: 0,
    });
  }, []);

  return {
    state,
    goToSection,
    setStoryChoice,
    toggleCandle,
    rearrangeKeepsakes,
    handleProposalResponse,
    reset,
  };
}
