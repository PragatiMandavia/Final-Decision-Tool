import React from 'react';
import { X, ExternalLink, Calculator, Database, Sliders, ShieldCheck, Sparkles } from 'lucide-react';

interface RelatedToolsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RelatedToolsModal: React.FC<RelatedToolsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const tools = [
    {
      title: 'Cascade Carbon Sink Credit Estimator',
      desc: 'Calculate total metric tons of CO2 equivalent (t CO2e) sequestered per ton of certified EBC biochar based on feedstock fixed carbon content.',
      icon: Calculator,
      badge: 'Interactive Model',
      link: 'https://cascade-biochar.eu/carbon-calculator',
    },
    {
      title: 'EU Feedstock Quality & Heavy Metal Database',
      desc: 'Look up baseline heavy metal and PAH safety profiles for 120+ European agricultural and forestry residue types prior to pyrolysis testing.',
      icon: Database,
      badge: 'Database',
      link: 'https://cascade-biochar.eu/feedstock-database',
    },
    {
      title: 'Pyrolysis CapEx & OpEx Cost Modeler',
      desc: 'Estimate capital expenditure, syngas energy offsets, and ROI for continuous rotary kiln pyrolysis plants (1,000 – 25,000 t/year).',
      icon: Sliders,
      badge: 'Financial Tool',
      link: 'https://cascade-biochar.eu/capex-modeler',
    },
    {
      title: 'European Biochar Certificate (EBC) Compliance Guide',
      desc: 'Step-by-step checklist for achieving EBC-Agro, EBC-Feed, and EBC-Sink accreditation for circular biochar production lines.',
      icon: ShieldCheck,
      badge: 'Regulatory Guide',
      link: 'https://cascade-biochar.eu/ebc-guidelines',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Modal Header */}
        <div className="bg-[#1B3A6B] text-white p-5 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Cascade &amp; THREE C Ecosystem Tools</h3>
              <p className="text-xs text-slate-300">
                Related European Interreg Circular Economy Utilities
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            aria-label="Close tools modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {tools.map((t, idx) => {
            const IconComp = t.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-400 transition-all space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[#1B3A6B]">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-900 group-hover:text-[#1B3A6B] transition-colors">
                        {t.title}
                      </h4>
                      <span className="text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                        {t.badge}
                      </span>
                    </div>
                  </div>

                  <a
                    href={t.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center text-xs font-bold text-emerald-700 hover:text-emerald-900 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm"
                  >
                    <span>Launch Tool</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                  </a>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed pl-12">
                  {t.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
