import React from 'react';
import { X, HelpCircle, Sparkles } from 'lucide-react';
import { STEPS } from '../data/decisionTreeData';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-2xl w-full flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Modal Header */}
        <div className="bg-[#1B3A6B] text-white p-5 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold">About Cascade Biomass Decision Help</h3>
              <p className="text-xs text-slate-300">
                EU Interreg North-West Europe / THREE C Circular Economy Project
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            aria-label="Close about modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-700 leading-relaxed">
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              Project Background &amp; Objective
            </h4>
            <p>
              The <strong>Cascade Biomass Decision Help Tool</strong> is an interactive circular economy web prototype developed to replace legacy H5P decision trees. It enables biomass managers, farmers, forestry operators, and project developers across North-West Europe to rapidly identify the most sustainable thermochemical processing path for organic residues.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-slate-900">
              Resolved Legacy H5P UX Issues
            </h4>
            <ul className="space-y-1.5 list-disc list-inside text-slate-600">
              <li><strong>Unified Navigation:</strong> Single, consistent Back/Next/Start-Over controls eliminate competing skipped screens.</li>
              <li><strong>Persistent Flow Progress:</strong> Overall progress indicator visible across all {STEPS.length} steps.</li>
              <li><strong>State Preservation:</strong> Users can jump back to edit any prior answer without losing flow state or starting from scratch.</li>
              <li><strong>Expanded Parameter Matrix:</strong> Full breakdown of %C, Density, Heavy Metals, PAH, SSA, Particle size, and Nutrients.</li>
            </ul>
          </div>

          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-slate-800 space-y-1">
            <strong className="block text-slate-900 font-bold">European Biochar Certificate (EBC) Alignment:</strong>
            <p className="text-[11px] text-slate-600">
              All process recommendations and post-treatment parameters adhere to EBC-Agro and EBC-Sink guidelines for carbon removal and soil safety.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#1B3A6B] hover:bg-[#12284b] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
