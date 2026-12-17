import React from 'react';
import { StepId } from '../types';
import { STEPS } from '../data/decisionTreeData';
import { ArrowLeft, ArrowRight, Printer, Share2, Check, RotateCcw } from 'lucide-react';

interface NavigationFooterProps {
  currentStepId: StepId;
  canGoNext: boolean;
  onGoBack: () => void;
  onGoNext: () => void;
  onRestart?: () => void;
  nextButtonText?: string;
  disableNextReason?: string;
  onPrint?: () => void;
  onShare?: () => void;
  isCopied?: boolean;
}

export const NavigationFooter: React.FC<NavigationFooterProps> = ({
  currentStepId,
  canGoNext,
  onGoBack,
  onGoNext,
  onRestart,
  nextButtonText,
  disableNextReason,
  onPrint,
  onShare,
  isCopied,
}) => {
  const currentStepIndex = STEPS.findIndex((s) => s.id === currentStepId);
  const isFirstStep = currentStepIndex === 0;
  const isFinalResultsStep = currentStepId === 'final_results';

  const defaultNextText = currentStepId === 'intro'
    ? 'Start the tool'
    : 'Next step';

  const labelToUse = nextButtonText || defaultNextText;

  return (
    <div className="sticky bottom-0 z-20 py-4 bg-[#f0f4f8]/80 backdrop-blur-md border-t border-slate-200/60 print:hidden">
      <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 sm:p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Left Side: Back Button */}
          <button
            onClick={onGoBack}
            disabled={isFirstStep}
            className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 min-w-[100px] sm:min-w-[120px] px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              isFirstStep
                ? 'bg-slate-100 text-slate-300 border border-slate-200/60 cursor-not-allowed'
                : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 cursor-pointer shadow-sm'
            }`}
            aria-label="Go back"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5 text-slate-600 shrink-0" />
            <span className="whitespace-nowrap">Back</span>
          </button>

          {/* Center Content */}
          <div className="text-center min-w-0 flex-1 px-2">
            {isFinalResultsStep ? (
              <div className="flex items-center justify-center space-x-2.5 flex-wrap gap-y-2">
                <button
                  onClick={onPrint}
                  className="inline-flex items-center justify-center px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#8BC53F] hover:bg-[#7db632] text-[#1B3A6B] transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                  aria-label="Print or Save PDF Report"
                >
                  <Printer className="w-4 h-4 mr-1.5 shrink-0" />
                  <span>Print / Save PDF</span>
                </button>

                <button
                  onClick={onShare}
                  className="inline-flex items-center justify-center px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors border border-slate-300 cursor-pointer whitespace-nowrap"
                  aria-label="Share Assessment Result"
                >
                  {isCopied ? (
                    <Check className="w-4 h-4 mr-1.5 text-[#8BC53F] shrink-0" />
                  ) : (
                    <Share2 className="w-4 h-4 mr-1.5 text-slate-600 shrink-0" />
                  )}
                  <span>{isCopied ? 'Copied!' : 'Share Result'}</span>
                </button>
              </div>
            ) : !canGoNext && disableNextReason ? (
              <span className="inline-block text-xs text-amber-700 font-semibold bg-amber-50 px-3 py-1 rounded-lg border border-amber-200">
                {disableNextReason}
              </span>
            ) : (
              <span className="text-xs sm:text-sm text-slate-500 font-medium">
                Use Back to revise an earlier answer — your progress is saved.
              </span>
            )}
          </div>

          {/* Right Side: Primary Next Action or Start Over */}
          <div className="flex items-center space-x-2 shrink-0">
            {isFinalResultsStep ? (
              onRestart && (
                <button
                  onClick={onRestart}
                  className="inline-flex items-center justify-center whitespace-nowrap shrink-0 min-w-[100px] sm:min-w-[120px] px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 cursor-pointer shadow-sm"
                  aria-label="Start New Assessment"
                >
                  <RotateCcw className="w-4 h-4 mr-1.5 text-slate-600 shrink-0" />
                  <span className="whitespace-nowrap">Start Over</span>
                </button>
              )
            ) : currentStepId !== 'intro' ? (
              <button
                onClick={onGoNext}
                disabled={!canGoNext}
                className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 min-w-[100px] sm:min-w-[120px] px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-sm ${
                  canGoNext
                    ? 'bg-[#8BC53F] hover:bg-[#7db632] text-[#1B3A6B] cursor-pointer'
                    : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                }`}
                aria-label={labelToUse}
              >
                <span className="whitespace-nowrap">{labelToUse}</span>
                <ArrowRight className="w-4 h-4 ml-1.5 stroke-[2.5] shrink-0" />
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

