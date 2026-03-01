
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ImageUpload from './components/ImageUpload';
import ResultCard from './components/ResultCard';
import Loader from './components/Loader';
import { analyzeCropImage } from './services/geminiService';
import { AnalysisResult, HistoryItem } from './types';

const App: React.FC = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load history from local storage
  useEffect(() => {
    const saved = localStorage.getItem('agroguard_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const saveToHistory = useCallback((imageUrl: string, analysis: AnalysisResult) => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      imageUrl,
      result: analysis,
    };
    const updatedHistory = [newItem, ...history].slice(0, 10); // Keep last 10
    setHistory(updatedHistory);
    localStorage.setItem('agroguard_history', JSON.stringify(updatedHistory));
  }, [history]);

  const handleImageUpload = async (base64Image: string) => {
    setAnalyzing(true);
    setResult(null);
    setError(null);
    setCurrentImage(base64Image);

    try {
      const analysis = await analyzeCropImage(base64Image);
      setResult(analysis);
      saveToHistory(base64Image, analysis);
    } catch (err: any) {
      console.error(err);
      setError("An error occurred during analysis. Please try a clearer image or check your connection.");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setCurrentImage(null);
    setError(null);
  };

  const loadFromHistory = (item: HistoryItem) => {
    setResult(item.result);
    setCurrentImage(item.imageUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl">
        <section className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-bold text-emerald-900 mb-4">
            Protect Your Harvest
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Snap a photo of your crop to instantly identify diseases, pests, and get expert treatment advice.
          </p>
        </section>

        {!result && !analyzing && (
          <ImageUpload onUpload={handleImageUpload} />
        )}

        {analyzing && <Loader />}

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded shadow-sm">
            <div className="flex items-center">
              <svg className="w-6 h-6 text-red-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-red-700 font-medium">{error}</p>
            </div>
            <button 
              onClick={handleReset}
              className="mt-3 text-red-600 font-semibold underline text-sm"
            >
              Try Again
            </button>
          </div>
        )}

        {result && currentImage && (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-4">
              <button 
                onClick={handleReset}
                className="flex items-center text-emerald-600 font-semibold hover:text-emerald-700 transition-colors"
              >
                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Upload New Photo
              </button>
              <div className="text-xs text-slate-400">Analysis completed</div>
            </div>
            <ResultCard result={result} imageUrl={currentImage} />
          </div>
        )}

        {history.length > 0 && !analyzing && !result && (
          <section className="mt-16">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              <svg className="w-5 h-5 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Recent Scans
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {history.map((item) => (
                <button
                  key={item.id}
                  onClick={() => loadFromHistory(item)}
                  className="group relative bg-white p-2 rounded-xl shadow-sm hover:shadow-md transition-all border border-slate-100 text-left overflow-hidden"
                >
                  <img 
                    src={item.imageUrl} 
                    alt={item.result.cropName} 
                    className="w-full h-32 object-cover rounded-lg mb-2"
                  />
                  <div className="px-1">
                    <p className="text-xs font-bold text-slate-700 truncate">{item.result.cropName}</p>
                    <p className="text-[10px] text-slate-400">{new Date(item.timestamp).toLocaleDateString()}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
