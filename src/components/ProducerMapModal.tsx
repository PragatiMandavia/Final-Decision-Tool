import React, { useState } from 'react';
import { PRODUCER_FACILITIES } from '../data/decisionTreeData';
import { X, MapPin, Search, Filter, Mail, ExternalLink, ShieldCheck, Factory, CheckCircle2 } from 'lucide-react';

interface ProducerMapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProducerMapModal: React.FC<ProducerMapModalProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');

  if (!isOpen) return null;

  const filteredFacilities = PRODUCER_FACILITIES.filter((fac) => {
    const matchesSearch =
      fac.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fac.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fac.feedstock.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCountry =
      selectedCountry === 'all' || fac.country.toLowerCase().includes(selectedCountry.toLowerCase());
    return matchesSearch && matchesCountry;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Modal Header */}
        <div className="bg-[#1B3A6B] text-white p-5 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Find a Biochar Producer Near You</h3>
              <p className="text-xs text-slate-300">
                EU Interreg Cascade Regional Biochar Facilities Directory (North-West Europe)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            aria-label="Close producer directory"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Controls */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by facility name, region, or feedstock..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <Filter className="w-4 h-4 text-slate-500" />
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="py-2 px-3 bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">All Countries</option>
              <option value="belgium">Belgium</option>
              <option value="netherlands">Netherlands</option>
              <option value="germany">Germany</option>
              <option value="france">France</option>
            </select>
          </div>
        </div>

        {/* Directory Content List */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {filteredFacilities.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs">
              No matching biochar facilities found for &ldquo;{searchTerm}&rdquo;.
            </div>
          ) : (
            filteredFacilities.map((fac) => (
              <div
                key={fac.id}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-400 transition-all shadow-sm space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="text-base font-bold text-slate-900">{fac.name}</h4>
                      <span className="text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                        {fac.country}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                      {fac.region}
                    </span>
                  </div>

                  <a
                    href={`mailto:${fac.contactEmail}?subject=Inquiry%20via%20Cascade%20Biomass%20Tool`}
                    className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1B3A6B] hover:bg-[#12284b] text-white transition-colors self-start sm:self-auto"
                  >
                    <Mail className="w-3.5 h-3.5 mr-1.5" />
                    Contact Producer
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <strong className="block text-slate-900 mb-0.5">Pyrolysis Tech &amp; Capacity:</strong>
                    <span>{fac.technology} ({fac.capacity})</span>
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <strong className="block text-slate-900 mb-0.5">Feedstock Utilized:</strong>
                    <span>{fac.feedstock}</span>
                  </div>
                </div>

                {/* Certifications */}
                <div className="flex items-center space-x-2 text-[11px] text-slate-600">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="font-semibold text-slate-800">Certifications:</span>
                  <div className="flex flex-wrap gap-1">
                    {fac.certifications.map((cert, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200 text-[10px] font-mono"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Close Directory
          </button>
        </div>
      </div>
    </div>
  );
};
