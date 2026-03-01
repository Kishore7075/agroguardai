
import React from 'react';
import { AnalysisResult } from '../types';

interface ResultCardProps {
  result: AnalysisResult;
  imageUrl: string;
}

const ResultCard: React.FC<ResultCardProps> = ({ result, imageUrl }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Healthy': return 'bg-green-100 text-green-800 border-green-200';
      case 'Caution': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Infected': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="md:flex">
        <div className="md:w-1/3 h-64 md:h-auto relative">
          <img 
            src={imageUrl} 
            alt="Analyzed crop" 
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4">
             <span className={`px-4 py-1.5 rounded-full text-sm font-bold border shadow-sm ${getStatusColor(result.healthStatus)}`}>
              {result.healthStatus}
            </span>
          </div>
        </div>
        
        <div className="md:w-2/3 p-6 md:p-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{result.cropName}</h2>
              <p className="text-emerald-600 font-semibold">{result.issueDetected}</p>
            </div>
          </div>

          <p className="text-slate-600 mb-6 leading-relaxed">
            {result.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-slate-800 mb-2 flex items-center">
                <svg className="w-4 h-4 mr-2 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Symptoms
              </h4>
              <ul className="text-sm text-slate-600 space-y-1">
                {result.symptoms.map((s, idx) => <li key={idx}>• {s}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 mb-2 flex items-center">
                <svg className="w-4 h-4 mr-2 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
                </svg>
                Prevention
              </h4>
              <ul className="text-sm text-slate-600 space-y-1">
                {result.preventionTips.map((t, idx) => <li key={idx}>• {t}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-emerald-50 p-6 md:p-8 border-t border-emerald-100">
        <h3 className="text-xl font-bold text-emerald-900 mb-6 flex items-center">
          <svg className="w-6 h-6 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.673.337a4 4 0 01-1.909.463H8a4 4 0 01-4-4V7a1 1 0 011-1h1.5a1 1 0 01.8.4l1.9 2.533a1 1 0 00.8.4H14a2 2 0 002-2V5a2 2 0 00-2-2H9a2 2 0 00-2 2v2.353" />
          </svg>
          Recommended Solutions
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-bold text-emerald-800 mb-4 uppercase tracking-wider text-xs">Chemical Control (Pesticides)</h4>
            <div className="space-y-4">
              {result.pesticideRecommendations.length > 0 ? (
                result.pesticideRecommendations.map((p, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-emerald-100">
                    <div className="flex justify-between">
                      <p className="font-bold text-slate-800">{p.name}</p>
                      <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded uppercase font-bold text-slate-500">{p.type}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">Dosage: {p.dosage}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-emerald-600 italic">No chemical control needed currently.</p>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-emerald-800 mb-4 uppercase tracking-wider text-xs">Organic & Natural Remedies</h4>
            <div className="space-y-3">
              {result.organicSolutions.map((sol, idx) => (
                <div key={idx} className="flex items-start">
                  <div className="w-5 h-5 bg-emerald-200 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <svg className="w-3 h-3 text-emerald-700" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-sm text-slate-700">{sol}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
