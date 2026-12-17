import React, { useState } from 'react';
import { StepId, DecisionAnswers, AnswerValue } from './types';
import { Check } from 'lucide-react';
import { ProgressBar } from './components/ProgressBar';
import { NavigationFooter } from './components/NavigationFooter';
import { IntroScreen } from './components/IntroScreen';
import { QuestionCard } from './components/QuestionCard';
import { FinalResultsScreen } from './components/FinalResultsScreen';
import { ProducerMapModal } from './components/ProducerMapModal';
import { RelatedToolsModal } from './components/RelatedToolsModal';
import { ContactModal } from './components/ContactModal';
import { AboutModal } from './components/AboutModal';
import { RestartConfirmModal } from './components/RestartConfirmModal';

export default function App() {
  const [currentStepId, setCurrentStepId] = useState<StepId>('intro');
  const [completedSteps, setCompletedSteps] = useState<Set<StepId>>(new Set(['intro']));
  const [answers, setAnswers] = useState<DecisionAnswers>({
    q1_residue: null,
    q2_ligneous: null,
    q3_volume: null,
  });

  // Modals state
  const [isProducerMapOpen, setIsProducerMapOpen] = useState(false);
  const [isRelatedToolsOpen, setIsRelatedToolsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isRestartConfirmOpen, setIsRestartConfirmOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    const isYesYesYes =
      answers.q1_residue === 'yes' &&
      answers.q2_ligneous === 'yes' &&
      (answers.q3_volume === 'tier_c' || answers.q3_volume === 'yes');

    const getQ3Label = () => {
      if (answers.q3_volume === 'tier_c' || answers.q3_volume === 'yes') return 'Industrial (> 100 t/yr)';
      if (answers.q3_volume === 'tier_b') return 'Medium Scale (10–100 t/yr)';
      if (answers.q3_volume === 'tier_a') return 'Micro Scale (0–10 t/yr)';
      return 'N/A';
    };

    const processTitle = isYesYesYes
      ? 'Continuous Pyrolysis Plant (> 100 t/yr)'
      : answers.q1_residue === 'no'
      ? 'Non-Residue Bio-Resource Pathway (LCA Required)'
      : answers.q2_ligneous === 'no'
      ? 'Drying & Pelletizing Required (Optional IFBB for Low Ash)'
      : answers.q3_volume === 'tier_b'
      ? 'Medium-Scale Pyrolysis Route (10–100 t/yr)'
      : answers.q3_volume === 'tier_a'
      ? 'Micro-Scale Pyrolysis Route (0–10 t/yr)'
      : 'Decentralized / Batch Pyrolysis Route (≤ 100 t/yr)';

    const summaryText = `Cascade Biomass Decision Assessment:
- Residue Status: ${answers.q1_residue?.toUpperCase() || 'N/A'}
- Ligneous Composition: ${answers.q2_ligneous?.toUpperCase() || 'N/A'}
- Annual Biomass Availability: ${getQ3Label()}
Recommended Process: ${processTitle}
Evaluated via EU Interreg Cascade Tool: ${window.location.href}`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  // Mark step as completed helper
  const markStepCompleted = (stepId: StepId) => {
    setCompletedSteps((prev) => new Set([...prev, stepId]));
  };

  // Request restart (opens modal)
  const handleRequestRestart = () => {
    setIsRestartConfirmOpen(true);
  };

  // Confirm restart (clears state)
  const handleConfirmRestart = () => {
    setCurrentStepId('intro');
    setCompletedSteps(new Set(['intro']));
    setAnswers({
      q1_residue: null,
      q2_ligneous: null,
      q3_volume: null,
    });
    setIsRestartConfirmOpen(false);
  };

  // Cancel restart (closes modal without state change)
  const handleCancelRestart = () => {
    setIsRestartConfirmOpen(false);
  };

  // Answer handler
  const handleSelectAnswer = (qId: 'q1_residue' | 'q2_ligneous' | 'q3_volume', val: any) => {
    setAnswers((prev) => ({
      ...prev,
      [qId]: val,
    }));
    markStepCompleted(qId);
  };

  // Check if Next button can be enabled
  const canGoNext = (): boolean => {
    if (currentStepId === 'intro') return true;
    if (currentStepId === 'q1_residue') return answers.q1_residue !== null;
    if (currentStepId === 'q2_ligneous') return answers.q2_ligneous !== null;
    if (currentStepId === 'q3_volume') return answers.q3_volume !== null;
    return false;
  };

  const getDisableNextReason = (): string | undefined => {
    if (currentStepId === 'q1_residue' && answers.q1_residue === null) {
      return 'Please select "Yes" or "No" to continue.';
    }
    if (currentStepId === 'q2_ligneous' && answers.q2_ligneous === null) {
      return 'Please select "Yes" or "No" to continue.';
    }
    if (currentStepId === 'q3_volume' && answers.q3_volume === null) {
      return 'Please select an availability tier to continue.';
    }
    return undefined;
  };

  // Dynamic Navigation Forward Logic
  const handleGoNext = () => {
    if (!canGoNext()) return;

    markStepCompleted(currentStepId);

    if (currentStepId === 'intro') {
      setCurrentStepId('q1_residue');
    } else if (currentStepId === 'q1_residue') {
      if (answers.q1_residue === 'yes') {
        setCurrentStepId('q2_ligneous');
      } else {
        // Diverge to Final Results path for Q1 No
        setCurrentStepId('final_results');
      }
    } else if (currentStepId === 'q2_ligneous') {
      if (answers.q2_ligneous === 'yes') {
        setCurrentStepId('q3_volume');
      } else {
        // Diverge to Final Results path for Q2 No
        setCurrentStepId('final_results');
      }
    } else if (currentStepId === 'q3_volume') {
      setCurrentStepId('final_results');
    }
  };

  // Dynamic Navigation Backward Logic
  const handleGoBack = () => {
    if (currentStepId === 'q1_residue') {
      setCurrentStepId('intro');
    } else if (currentStepId === 'q2_ligneous') {
      setCurrentStepId('q1_residue');
    } else if (currentStepId === 'q3_volume') {
      setCurrentStepId('q2_ligneous');
    } else if (currentStepId === 'final_results') {
      // Determine where results came from
      if (answers.q1_residue === 'no') {
        setCurrentStepId('q1_residue');
      } else if (answers.q2_ligneous === 'no') {
        setCurrentStepId('q2_ligneous');
      } else {
        setCurrentStepId('q3_volume');
      }
    }
  };

  // Directly jump to a specific step (via breadcrumb or edit buttons)
  const handleJumpToStep = (stepId: StepId) => {
    setCurrentStepId(stepId);
  };

  const handleJumpToQuestion = (qId: 'q1_residue' | 'q2_ligneous' | 'q3_volume') => {
    setCurrentStepId(qId);
  };

  const getBackLabel = (): string => {
    if (currentStepId === 'q1_residue') return 'Back to Intro';
    if (currentStepId === 'q2_ligneous') return 'Back to Question 1';
    if (currentStepId === 'q3_volume') return 'Back to Question 2';
    if (currentStepId === 'final_results') {
      if (answers.q1_residue === 'no') return 'Back to Question 1';
      if (answers.q2_ligneous === 'no') return 'Back to Question 2';
      return 'Back to Question 3';
    }
    return 'Back';
  };

  return (
    <div className="min-h-screen flex flex-col text-slate-800 font-sans selection:bg-[#8BC53F] selection:text-[#1B3A6B]">

      {/* Persistent Overall Flow Progress Bar */}
      <ProgressBar
        currentStepId={currentStepId}
        completedSteps={completedSteps}
        onStepClick={handleJumpToStep}
        onGoBack={handleGoBack}
        backLabel={getBackLabel()}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {currentStepId === 'intro' && (
          <IntroScreen onStart={handleGoNext} />
        )}

        {(currentStepId === 'q1_residue' ||
          currentStepId === 'q2_ligneous' ||
          currentStepId === 'q3_volume') && (
          <QuestionCard
            questionId={currentStepId}
            currentAnswer={answers[currentStepId]}
            onSelectAnswer={(val) => handleSelectAnswer(currentStepId, val)}
          />
        )}

        {currentStepId === 'final_results' && (
          <FinalResultsScreen
            answers={answers}
            onOpenProducerMap={() => setIsProducerMapOpen(true)}
            onOpenRelatedTools={() => setIsRelatedToolsOpen(true)}
            onOpenContact={() => setIsContactOpen(true)}
            onJumpToQuestion={handleJumpToQuestion}
          />
        )}
      </main>

      {/* Toast Notification for Clipboard Copy */}
      {copied && (
        <div className="fixed top-20 right-4 z-50 bg-[#1B3A6B] text-white px-4 py-2.5 rounded-xl shadow-2xl border border-[#8BC53F] flex items-center space-x-2 text-xs font-bold animate-bounce">
          <Check className="w-4 h-4 text-[#8BC53F]" />
          <span>Decision summary copied to clipboard!</span>
        </div>
      )}

      {/* Unified Navigation Footer */}
      <NavigationFooter
        currentStepId={currentStepId}
        canGoNext={canGoNext()}
        onGoBack={handleGoBack}
        onGoNext={handleGoNext}
        onRestart={handleRequestRestart}
        disableNextReason={getDisableNextReason()}
        onPrint={handlePrint}
        onShare={handleShare}
        isCopied={copied}
      />

      {/* Drawer / Modals */}
      <ProducerMapModal
        isOpen={isProducerMapOpen}
        onClose={() => setIsProducerMapOpen(false)}
      />

      <RelatedToolsModal
        isOpen={isRelatedToolsOpen}
        onClose={() => setIsRelatedToolsOpen(false)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        answers={answers}
      />

      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />

      <RestartConfirmModal
        isOpen={isRestartConfirmOpen}
        onConfirm={handleConfirmRestart}
        onCancel={handleCancelRestart}
      />
    </div>
  );
}
