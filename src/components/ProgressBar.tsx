import React from 'react';
import { StepId } from '../types';
import { STEPS } from '../data/decisionTreeData';
import { ArrowLeft } from 'lucide-react';

interface ProgressBarProps {
  currentStepId: StepId;
  completedSteps: Set<StepId>;
  onStepClick: (stepId: StepId) => void;
  onGoBack?: () => void;
  backLabel?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  currentStepId,
  completedSteps,
  onStepClick,
  onGoBack,
  backLabel,
}) => {
  const currentStep = STEPS.find((s) => s.id === currentStepId);
  const currentStepIndex = STEPS.findIndex((s) => s.id === currentStepId);
  const currentStepTitle = STEPS.find((s) => s.id === currentStepId)?.title || currentStep?.title || STEPS[0].title;
  const progressPercent = Math.round(((currentStepIndex !== -1 ? currentStepIndex + 1 : 1) / STEPS.length) * 100);
  const showTopBack = currentStepId !== 'intro' && Boolean(onGoBack);

  return (
    <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 print:hidden">
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 sm:p-5 space-y-3">
        {showTopBack && (
          <div className="flex items-center justify-between pb-1 border-b border-slate-100">
            <button
              type="button"
              onClick={onGoBack}
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#1B3A6B] hover:text-[#0F2547] hover:bg-slate-100 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
              aria-label={backLabel || 'Back to previous step'}
            >
              <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>{backLabel || 'Back'}</span>
            </button>
            <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
              Step {currentStepIndex !== -1 ? currentStepIndex + 1 : 1} of {STEPS.length}
            </span>
          </div>
        )}

        {/* Top row: Title on left, step pills on right in single non-wrapping line */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <h2 className="text-base sm:text-lg font-extrabold text-[#1B3A6B] tracking-tight shrink-0">
            {STEPS.find((s) => s.id === currentStepId)?.title || currentStepTitle}
          </h2>

          <div className="flex items-center space-x-1 sm:space-x-1.5 overflow-x-auto flex-nowrap max-w-full py-0.5 scrollbar-none">
            {STEPS.map((step, stepIdx) => {
              const isActive = currentStepId === step.id;
              const isDone = completedSteps.has(step.id) || stepIdx < currentStepIndex;
              const isClickable = isDone || stepIdx <= currentStepIndex;
              const label = step.shortLabel.replace('Question ', 'Q');

              return (
                <button
                  key={step.id}
                  onClick={() => isClickable && onStepClick(step.id)}
                  disabled={!isClickable}
                  className={`px-2 sm:px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold whitespace-nowrap flex-shrink-0 transition-all ${
                    isActive
                      ? 'bg-[#1B3A6B] text-white ring-2 ring-[#8BC53F]'
                      : isDone
                      ? 'bg-[#8BC53F]/20 text-[#1B3A6B] border border-[#8BC53F]/40 cursor-pointer hover:bg-[#8BC53F]/30'
                      : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                  }`}
                  aria-label={`Go to step ${step.title}`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Progress track */}
        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden border border-slate-200/80">
          <div
            className="bg-[#8BC53F] h-full transition-all duration-300 ease-out rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
};
