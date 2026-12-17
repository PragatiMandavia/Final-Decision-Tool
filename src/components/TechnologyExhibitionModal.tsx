import React from 'react';
import {
  X,
  ExternalLink,
  Flame,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Gauge,
  Factory,
  Globe,
  Sparkles,
} from 'lucide-react';
import pyronetImg from '../assets/images/pyronet_pyrolysis_system_1794482063668.jpg';
import kiraImg from '../assets/images/kira_technology_biogs_1794482076841.jpg';

interface TechnologyExhibitionModalProps {
  technologyId: 'pyronet' | 'kira' | null;
  onClose: () => void;
}

export const TechnologyExhibitionModal: React.FC<TechnologyExhibitionModalProps> = ({
  technologyId,
  onClose,
}) => {
  if (!technologyId) return null;

  const isPyronet = technologyId === 'pyronet';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-3xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-[#1B3A6B] via-[#0F2547] to-[#0A1A33] text-white flex items-center justify-between">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-1.5 text-[11px] font-bold text-[#8BC53F] uppercase tracking-wider bg-white/10 px-2.5 py-0.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#8BC53F]" />
              <span>Commercial Biochar Equipment Database</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              {isPyronet ? 'PyroNet GmbH — Pyrolysis Heating Systems' : 'KiRa Technology srl — BioGS-1.0 Micro-CHP'}
            </h3>
            <p className="text-xs text-slate-300">
              {isPyronet
                ? 'Arlesheim / Biel, Switzerland • Decentralised Carbon-Negative Heating'
                : 'Savignano sul Rubicone, Italy • Carbon-Negative Combined Heat & Power'}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 ml-3"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6 text-slate-800">
          {/* Main Photo Banner */}
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-sm max-h-72">
            <img
              src={isPyronet ? pyronetImg : kiraImg}
              alt={isPyronet ? 'PyroNet Pyrolysis System' : 'KiRa Technology BioGS Unit'}
              className="w-full h-64 sm:h-72 object-cover"
            />
            <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-xl border border-white/20 font-medium">
              {isPyronet
                ? 'PyroHeat / PyroFarm automated pyrolysis boiler & biochar station'
                : 'BioGS-1.0 modular biomass micro-CHP with integrated Stirling engine'}
            </div>
          </div>

          {/* Technology Overview */}
          <div className="space-y-2">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#1B3A6B] flex items-center gap-1.5">
              <Factory className="w-4 h-4 text-[#8BC53F]" />
              Technology Architecture &amp; Operation
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {isPyronet
                ? 'Pyronet adapts industrial pyrolysis principles into compact, automated central heating units suitable for agriculture, farm estates, and commercial buildings. Biomass (wood chips or pellets) is thermochemically decomposed in an oxygen-depleted high-grade refractory chamber. Volatile wood syngases are cleanly oxidized to deliver high-temperature domestic heating, while the carbon backbone is permanently retained as premium, certified biochar.'
                : 'KiRa Technology developed the BioGS-1.0 system, a carbon-negative micro-CHP (Combined Heat and Power) unit tailored for agricultural holdings, farms, and off-grid facilities. Through a controlled gasification-pyrolysis hybrid process, residual agricultural biomass and wood pellets generate combustible syngas that powers a patented Stirling engine, generating electrical power, hot water heating, and high-porosity biochar simultaneously.'}
            </p>
          </div>

          {/* Key Specifications Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Operational Specifications
              </span>
              <ul className="text-xs text-slate-700 space-y-1.5">
                {isPyronet ? (
                  <>
                    <li className="flex items-start gap-1.5">
                      <Gauge className="w-3.5 h-3.5 text-[#1B3A6B] shrink-0 mt-0.5" />
                      <span><strong>Thermal Capacity:</strong> 9 kW to 60+ kW modular heating</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-[#1B3A6B] shrink-0 mt-0.5" />
                      <span><strong>Feedstock:</strong> Wood chips (&lt;20% moisture) and wood pellets</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#8BC53F] shrink-0 mt-0.5" />
                      <span><strong>Carbon Balance:</strong> Locks ~280g CO₂ eq per kWh produced</span>
                    </li>
                  </>
                ) : (
                  <>
                    <li className="flex items-start gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-[#1B3A6B] shrink-0 mt-0.5" />
                      <span><strong>Cogeneration:</strong> Electricity + hot water via Stirling engine</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Gauge className="w-3.5 h-3.5 text-[#1B3A6B] shrink-0 mt-0.5" />
                      <span><strong>Efficiency:</strong> Total system efficiency exceeds 94%</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-[#1B3A6B] shrink-0 mt-0.5" />
                      <span><strong>Feedstock:</strong> Agricultural pruning pellets, shells, dry residues</span>
                    </li>
                  </>
                )}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Biochar Output &amp; Standards
              </span>
              <ul className="text-xs text-slate-700 space-y-1.5">
                {isPyronet ? (
                  <>
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8BC53F] shrink-0 mt-0.5" />
                      <span><strong>Biochar Station:</strong> Automated pneumatic cooling &amp; 20% humidification</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8BC53F] shrink-0 mt-0.5" />
                      <span><strong>Quality Certification:</strong> Meets European Biochar Certificate (EBC-AgroBio)</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8BC53F] shrink-0 mt-0.5" />
                      <span><strong>Bagging:</strong> Direct dust-free discharge into standard BigBags</span>
                    </li>
                  </>
                ) : (
                  <>
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8BC53F] shrink-0 mt-0.5" />
                      <span><strong>Biochar Quality:</strong> High fixed-carbon, microporous agronomic grade</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8BC53F] shrink-0 mt-0.5" />
                      <span><strong>Application:</strong> On-farm soil conditioning, manure treatment, bedding</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8BC53F] shrink-0 mt-0.5" />
                      <span><strong>Self-Sufficiency:</strong> Decentralized electrical independence for farms</span>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Modal Footer with External Link */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-600 flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-[#1B3A6B]" />
            <span>Official manufacturer website &amp; technical inquiries</span>
          </div>

          <div className="flex items-center space-x-2.5 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-1/2 sm:w-auto px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Close
            </button>
            <a
              href={isPyronet ? 'https://pyronet.ch/' : 'https://www.kiratechnology.com/en/'}
              target="_blank"
              rel="noopener noreferrer"
              className="w-1/2 sm:w-auto inline-flex items-center justify-center space-x-1.5 px-5 py-2 rounded-xl text-xs font-bold text-[#1B3A6B] bg-[#8BC53F] hover:bg-[#7db632] transition-colors shadow-sm cursor-pointer"
            >
              <span>Visit {isPyronet ? 'pyronet.ch' : 'kiratechnology.com'}</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
