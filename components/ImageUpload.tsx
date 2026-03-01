
import React, { useRef, useState, useEffect } from 'react';

interface ImageUploadProps {
  onUpload: (base64Image: string) => void;
}

interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const [dragActive, setDragActive] = useState(false);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [crop, setCrop] = useState<CropArea>({ x: 10, y: 10, width: 80, height: 80 });
  const [isResizing, setIsResizing] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target?.result as string;
        setOriginalImage(base64);
        // Reset adjustments
        setBrightness(100);
        setContrast(100);
        setCrop({ x: 10, y: 10, width: 80, height: 80 });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleAnalyze = () => {
    if (!originalImage || !imageRef.current) return;

    const img = imageRef.current;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // The crop is in percentages relative to the displayed image container
    // We need to map this to the actual image natural dimensions
    const naturalWidth = img.naturalWidth;
    const naturalHeight = img.naturalHeight;

    const cropX = (crop.x / 100) * naturalWidth;
    const cropY = (crop.y / 100) * naturalHeight;
    const cropWidth = (crop.width / 100) * naturalWidth;
    const cropHeight = (crop.height / 100) * naturalHeight;

    canvas.width = cropWidth;
    canvas.height = cropHeight;

    // Apply filters to canvas
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%)`;
    
    // Draw only the cropped portion
    ctx.drawImage(
      img,
      cropX, cropY, cropWidth, cropHeight, // Source
      0, 0, cropWidth, cropHeight          // Destination
    );

    const processedBase64 = canvas.toDataURL('image/jpeg', 0.9);
    onUpload(processedBase64);
  };

  const handleCancel = () => {
    setOriginalImage(null);
  };

  // Simple manual crop logic
  const onMouseDown = (e: React.MouseEvent | React.TouchEvent, type: 'move' | 'resize') => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    setStartPos({ x: clientX, y: clientY });
    if (type === 'move') setIsMoving(true);
    else setIsResizing(true);
  };

  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!isMoving && !isResizing) return;
      if (!containerRef.current) return;

      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      
      const rect = containerRef.current.getBoundingClientRect();
      const dx = ((clientX - startPos.x) / rect.width) * 100;
      const dy = ((clientY - startPos.y) / rect.height) * 100;

      if (isMoving) {
        setCrop(prev => ({
          ...prev,
          x: Math.max(0, Math.min(100 - prev.width, prev.x + dx)),
          y: Math.max(0, Math.min(100 - prev.height, prev.y + dy)),
        }));
      } else if (isResizing) {
        setCrop(prev => ({
          ...prev,
          width: Math.max(10, Math.min(100 - prev.x, prev.width + dx)),
          height: Math.max(10, Math.min(100 - prev.y, prev.height + dy)),
        }));
      }

      setStartPos({ x: clientX, y: clientY });
    };

    const handleUp = () => {
      setIsMoving(false);
      setIsResizing(false);
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('touchmove', handleMove);
    window.addEventListener('touchend', handleUp);
    
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleUp);
    };
  }, [isMoving, isResizing, startPos]);

  if (originalImage) {
    return (
      <div className="w-full animate-in fade-in zoom-in duration-300">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-emerald-100 max-w-2xl mx-auto">
          <div className="p-4 border-b border-slate-50 flex justify-between items-center bg-slate-50">
            <h3 className="font-bold text-emerald-900 flex items-center">
              <svg className="w-5 h-5 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Enhance Image Accuracy
            </h3>
            <button onClick={handleCancel} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="p-6">
            <div className="relative mb-8 select-none" ref={containerRef}>
              <div className="rounded-xl overflow-hidden bg-slate-900 relative aspect-video flex items-center justify-center">
                <img 
                  ref={imageRef}
                  src={originalImage} 
                  alt="Crop preview" 
                  className="max-w-full max-h-full transition-all"
                  style={{ filter: `brightness(${brightness}%) contrast(${contrast}%)` }}
                />
                
                {/* Crop Overlay Mask */}
                <div className="absolute inset-0 bg-black/60 pointer-events-none" style={{
                  clipPath: `polygon(
                    0% 0%, 0% 100%, ${crop.x}% 100%, ${crop.x}% ${crop.y}%, 
                    ${crop.x + crop.width}% ${crop.y}%, ${crop.x + crop.width}% ${crop.y + crop.height}%, 
                    ${crop.x}% ${crop.y + crop.height}%, ${crop.x}% 100%, 100% 100%, 100% 0%
                  )`
                }}></div>

                {/* Crop Draggable Area */}
                <div 
                  className="absolute border-2 border-emerald-400 shadow-[0_0_0_1px_rgba(0,0,0,0.3)] cursor-move"
                  style={{ left: `${crop.x}%`, top: `${crop.y}%`, width: `${crop.width}%`, height: `${crop.height}%` }}
                  onMouseDown={(e) => onMouseDown(e, 'move')}
                  onTouchStart={(e) => onMouseDown(e, 'move')}
                >
                  <div className="absolute top-0 left-0 w-full h-full bg-white/5"></div>
                  {/* Resize Handle */}
                  <div 
                    className="absolute -bottom-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full border-2 border-white cursor-se-resize shadow-lg flex items-center justify-center"
                    onMouseDown={(e) => { e.stopPropagation(); onMouseDown(e, 'resize'); }}
                    onTouchStart={(e) => { e.stopPropagation(); onMouseDown(e, 'resize'); }}
                  >
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
              <p className="text-center text-[10px] text-slate-400 mt-2 uppercase tracking-widest font-bold">Drag box to focus on the infection</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold text-slate-700">Brightness</label>
                  <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-500">{brightness}%</span>
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="200" 
                  value={brightness} 
                  onChange={(e) => setBrightness(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold text-slate-700">Contrast</label>
                  <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-500">{contrast}%</span>
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="200" 
                  value={contrast} 
                  onChange={(e) => setContrast(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleAnalyze}
                className="flex-1 bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:bg-emerald-700 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center"
              >
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Analyze Selected Area
              </button>
              <button 
                onClick={handleCancel}
                className="bg-slate-100 text-slate-600 px-8 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div 
        className={`relative border-2 border-dashed rounded-3xl p-8 md:p-12 text-center transition-all ${
          dragActive ? 'border-emerald-500 bg-emerald-50' : 'border-slate-300 bg-white hover:border-emerald-400 shadow-sm'
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={(e) => e.target.files && handleFile(e.target.files[0])}
          accept="image/*"
          className="hidden"
        />
        <input 
          type="file" 
          ref={cameraInputRef}
          onChange={(e) => e.target.files && handleFile(e.target.files[0])}
          accept="image/*"
          capture="environment"
          className="hidden"
        />

        <div className="flex flex-col items-center">
          <div className="w-24 h-24 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-inner">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          
          <h3 className="text-2xl font-extrabold text-slate-800 mb-2">Check Your Crop Health</h3>
          <p className="text-slate-500 mb-10 max-w-sm mx-auto leading-relaxed">
            Snap a photo or upload from your device. You can crop and adjust clarity before analysis for better results.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
            <button 
              onClick={() => cameraInputRef.current?.click()}
              className="flex-1 bg-emerald-600 text-white px-6 py-4 rounded-2xl font-bold text-lg shadow-lg hover:bg-emerald-700 transition-all flex items-center justify-center group"
            >
              <svg className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Camera
            </button>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 bg-white border-2 border-emerald-600 text-emerald-600 px-6 py-4 rounded-2xl font-bold text-lg shadow-sm hover:bg-emerald-50 transition-all flex items-center justify-center"
            >
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Gallery
            </button>
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        {[
          { step: "Selection", desc: "Select a clear photo of the leaf or stem.", icon: "📸" },
          { step: "Adjustment", desc: "Crop the area and adjust brightness for clarity.", icon: "✨" },
          { step: "Diagnosis", desc: "Get instant results and pesticide solutions.", icon: "🔬" }
        ].map((item, i) => (
          <div key={i} className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div className="text-3xl mb-3">{item.icon}</div>
            <div className="font-bold text-emerald-800 text-lg mb-2">{item.step}</div>
            <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageUpload;
