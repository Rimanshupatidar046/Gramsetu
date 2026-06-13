import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FlaskConical, 
  HelpCircle, 
  ChevronRight, 
  CheckCircle2, 
  Sparkles, 
  FileSpreadsheet, 
  ArrowUpRight, 
  Leaf, 
  Send,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useNotifications } from '../hooks/useNotifications';

export default function FarmerSoilAdvisor() {
  const { sendNotification } = useNotifications();
  const [ph, setPh] = useState<number>(6.5);
  const [nitrogen, setNitrogen] = useState<number>(45);
  const [phosphorus, setPhosphorus] = useState<number>(38);
  const [potassium, setPotassium] = useState<number>(50);
  const [soilType, setSoilType] = useState<string>('black');
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasResult, setHasResult] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Agronomy Chat state
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { sender: 'bot', text: 'Namaste! I am your GramMitra Agro-AI Assistant. Input your soil nutrients above or type your cropping questions below.' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setUploadedFile(file.name);
      
      // Auto-populate mock soil stats based on file to simulate OCR report parsing
      setPh(6.2);
      setNitrogen(55);
      setPhosphorus(42);
      setPotassium(65);
      setSoilType('alluvial');
      
      sendNotification({
        userId: '1',
        title: 'Soil Report Parsed! 📄',
        message: `Successfully extracted soil data from ${file.name}. Configured live metrics.`,
        type: 'success'
      });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const name = e.target.files[0].name;
      setUploadedFile(name);
      setPh(6.8);
      setNitrogen(40);
      setPhosphorus(35);
      setPotassium(55);
      setSoilType('red');

      sendNotification({
        userId: '1',
        title: 'Report Loaded Successfully',
        message: `Metrics updated using values from ${name}.`,
        type: 'info'
      });
    }
  };

  const runSoilAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setHasResult(true);
      sendNotification({
        userId: '1',
        title: 'Crop & Fertilizer Plan Ready 🌾',
        message: 'BioFarms India Soil Diagnostics simulated. View recommendation details.',
        type: 'success'
      });
    }, 1800);
  };

  const askMitra = (question: string) => {
    if (!question.trim()) return;
    const newHistory = [...chatHistory, { sender: 'user', text: question }];
    setChatHistory(newHistory);
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = "Your soil metrics show balanced potassium, but low nitrogen. We highly advise applying Organic NPK Fertilizer Mix (₹1,200/sack) or neem-coated urea during initial irrigation.";
      if (question.toLowerCase().includes('cotton')) {
        reply = "Cotton flourishes ideally in black soil at pH 6.0 to 7.5. Your nitrogen levels are moderate; add 50kg/acre of Nitrogen booster and use Bt Cotton Seeds.";
      } else if (question.toLowerCase().includes('wheat')) {
        reply = "Wheat is a great choice for your alluvial soil mixture. We recommend high-yield Wheat HD2967 seed supplies bundled with phosphate boosters for strong roots.";
      } else if (question.toLowerCase().includes('ph')) {
        reply = `A soil pH of ${ph} is slightly acidic to neutral. Adding a small content of agricultural gypsum powder or bio-compost manure will secure perfect root conditions.`;
      }
      setChatHistory(prev => [...prev, { sender: 'bot', text: reply }]);
      setIsTyping(false);
    }, 1200);
  };

  // Recommendations calculated based on inputs
  const getCropScore = (name: string, optimalPhMin: number, optimalPhMax: number, minN: number) => {
    const phOk = ph >= optimalPhMin && ph <= optimalPhMax;
    const nOk = nitrogen >= minN;
    if (phOk && nOk) return { level: 'Optimal', color: 'text-green-600 bg-green-50 border-green-100', width: 'w-full' };
    if (phOk || nOk) return { level: 'Moderate', color: 'text-amber-600 bg-amber-50 border-amber-100', width: 'w-2/3' };
    return { level: 'Low Suitability', color: 'text-red-600 bg-red-50 border-red-100', width: 'w-1/3' };
  };

  return (
    <div className="min-h-screen bg-beige/30 pt-28 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] text-primary-green">Agronomy Lab Portal</span>
            <h1 className="text-4xl md:text-5xl font-display font-black text-dark-green tracking-tight mt-1">
              Soil & Crop Health AI Advisor
            </h1>
            <p className="text-sm font-medium text-gray-500 mt-2">
              Optimize crop placement, test fertilizer inputs, and get immediate agronomist diagnoses.
            </p>
          </div>
          <div className="p-1 px-3 bg-white/80 backdrop-blur-md rounded-xl border border-black/5 text-[10px] font-black uppercase tracking-widest text-[#1fa971] flex items-center gap-1.5 shadow-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
            Lab Integration Active
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Soil Input Section */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary-green/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary-green/10 rounded-xl flex items-center justify-center text-primary-green">
                  <FlaskConical size={18} />
                </div>
                <h2 className="font-bold text-dark-green text-lg tracking-tight">Soil Chemistry Values</h2>
              </div>

              {/* Upload Report simulation */}
              <div 
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={cn(
                  "border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all duration-300 relative group mb-6",
                  isDragging ? "border-primary-green bg-primary-green/5" : "border-gray-200 hover:border-primary-green bg-beige/10"
                )}
              >
                <input 
                  type="file" 
                  accept=".pdf,image/*" 
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                  onChange={handleFileSelect} 
                />
                <p className="text-[10px] font-black uppercase tracking-widest text-dark-green group-hover:text-primary-green transition-colors">
                  {uploadedFile ? `✓ ${uploadedFile}` : "Drag & Drop Soil Lab PDF"}
                </p>
                <p className="text-[9px] text-gray-400 font-medium mt-1">
                  {uploadedFile ? "Values successfully calibrated" : "Or click to browse from device"}
                </p>
              </div>

              {/* Input Sliders */}
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-wider text-dark-green mb-1.5">
                    <span>Soil pH Indicator</span>
                    <span className="text-primary-green">{ph} ph</span>
                  </div>
                  <input 
                    type="range" 
                    min="4" 
                    max="9" 
                    step="0.1" 
                    value={ph} 
                    onChange={(e) => setPh(parseFloat(e.target.value))}
                    className="w-full accent-primary-green bg-gray-100 rounded-lg appearance-none h-1.5 cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] font-bold text-gray-400 uppercase mt-1">
                    <span>Acidic (4.0)</span>
                    <span>Neutral (7.0)</span>
                    <span>Alkaline (9.0)</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-wider text-dark-green mb-1.5">
                    <span>Nitrogen (N) - ppm</span>
                    <span className="text-blue-500">{nitrogen} N</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="100" 
                    value={nitrogen} 
                    onChange={(e) => setNitrogen(parseInt(e.target.value))}
                    className="w-full accent-blue-500 bg-gray-100 rounded-lg appearance-none h-1.5 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-wider text-dark-green mb-1.5">
                    <span>Phosphorus (P) - ppm</span>
                    <span className="text-orange-500">{phosphorus} P</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="100" 
                    value={phosphorus} 
                    onChange={(e) => setPhosphorus(parseInt(e.target.value))}
                    className="w-full accent-orange-500 bg-gray-100 rounded-lg appearance-none h-1.5 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-wider text-dark-green mb-1.5">
                    <span>Potassium (K) - ppm</span>
                    <span className="text-purple-500">{potassium} K</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="100" 
                    value={potassium} 
                    onChange={(e) => setPotassium(parseInt(e.target.value))}
                    className="w-full accent-purple-500 bg-gray-100 rounded-lg appearance-none h-1.5 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-dark-green mb-1.5">Local Soil Texture</label>
                  <select 
                    value={soilType}
                    onChange={(e) => setSoilType(e.target.value)}
                    className="w-full bg-beige/30 hover:bg-beige/50 border border-black/5 rounded-xl px-4 py-3 text-xs font-bold text-dark-green outline-none"
                  >
                    <option value="black">Deep Cotton Black Clay Soil</option>
                    <option value="red">Red Clay Sandy Loam</option>
                    <option value="alluvial">Alluvial Silt Riverbed</option>
                    <option value="laterite">Laterite Gravel Hardpan</option>
                  </select>
                </div>

                <button
                  onClick={runSoilAnalysis}
                  disabled={isAnalyzing}
                  className={cn(
                    "w-full py-4 rounded-xl text-xs font-black uppercase tracking-widest text-white shadow-lg shadow-primary-green/20 transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer",
                    isAnalyzing ? "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none" : "bg-primary-green hover:bg-dark-green"
                  )}
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Analyzing Report...
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} /> Run Health Diagnosis
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>

          {/* AI Advisor Crop Suitability & Fertilizers Output */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-2xl relative">
              
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-green/10 rounded-xl flex items-center justify-center text-primary-green">
                    <Leaf size={18} />
                  </div>
                  <div>
                    <h2 className="font-bold text-dark-green text-lg tracking-tight">AI Crop Adaptability</h2>
                    <p className="text-[10px] font-bold text-primary-green uppercase tracking-widest mt-0.5">Matching inputs to regional suitability</p>
                  </div>
                </div>
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  {soilType.toUpperCase()} SOIL
                </div>
              </div>

              {!hasResult ? (
                <div className="bg-beige/10 rounded-3xl p-10 text-center border border-dashed border-dark-green/10 flex flex-col items-center">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-orange-500 border border-orange-100 mb-4 shadow-sm">
                    <AlertCircle size={24} />
                  </div>
                  <h4 className="text-base font-black text-dark-green uppercase tracking-wide">Diagnosis Awaiting Input</h4>
                  <p className="text-xs text-gray-400 font-bold max-w-sm mx-auto mt-2 leading-relaxed">
                    Adjust the pH and essential chemical sliders on the left panel & click "Run Health Diagnosis" to generate optimized crop compatibility matrix.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Suitability Cards */}
                  <div className="space-y-4">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Top Crop Rankings</p>
                    
                    {[
                      { name: 'Bt Solitaire Cotton', phMin: 6.0, phMax: 7.5, N: 40, yield: '2.4 tons/acre' },
                      { name: 'Sona Masuri Rice', phMin: 5.5, phMax: 6.5, N: 60, yield: '3.1 tons/acre' },
                      { name: 'HD2967 High-Yield Wheat', phMin: 6.0, phMax: 7.0, N: 45, yield: '2.8 tons/acre' },
                      { name: 'Improved JS335 Soybean', phMin: 6.2, phMax: 7.3, N: 30, yield: '1.8 tons/acre' }
                    ].map((crop, i) => {
                      const score = getCropScore(crop.name, crop.phMin, crop.phMax, crop.N);
                      return (
                        <div key={i} className="p-4 bg-beige/20 rounded-2xl border border-black/[0.02] flex items-center justify-between">
                          <div className="flex-1 mr-4">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[12px] font-black text-dark-green">{crop.name}</span>
                              <span className={cn("px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-tight border", score.color)}>
                                {score.level}
                              </span>
                            </div>
                            <p className="text-[9px] text-gray-400 font-bold uppercase mt-1">Est. Harvest: <span className="text-dark-green font-black">{crop.yield}</span></p>
                            <div className="w-full bg-gray-100 h-1 rounded-full mt-2 overflow-hidden">
                              <div className={cn("h-full bg-primary-green rounded-full", score.width)} />
                            </div>
                          </div>
                          <ArrowUpRight size={14} className="text-gray-300 group-hover:text-primary-green" />
                        </div>
                      );
                    })}
                  </div>

                  {/* Fertilizer Strategy */}
                  <div className="bg-beige/30 p-6 rounded-3xl border border-dark-green/5 space-y-4">
                    <p className="text-[10px] font-black text-primary-green uppercase tracking-widest">Recommended Soil Correction Plan</p>
                    
                    <div className="space-y-4">
                      <div className="bg-white p-4 rounded-2xl shadow-sm border border-black/[0.02]">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-4 h-4 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-[9px]">1</span>
                          <span className="text-[10px] font-black uppercase text-dark-green">Nutrient Optimization</span>
                        </div>
                        <p className="text-xs text-gray-500 font-bold leading-normal">
                          {nitrogen < 50 
                            ? "Provide 2 sacks of Organic NPK per acre. Nitrogen stores are currently too low for ideal vegetation growth cycles."
                            : "Urea dosage should be kept moderate. Shift focus to phosphate-rich soil supplements."
                          }
                        </p>
                      </div>

                      <div className="bg-white p-4 rounded-2xl shadow-sm border border-black/[0.02]">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-4 h-4 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-[9px]">2</span>
                          <span className="text-[10px] font-black uppercase text-dark-green">pH Balance correction</span>
                        </div>
                        <p className="text-xs text-gray-500 font-bold leading-normal">
                          {ph < 6 
                            ? "Acidity level is marked high. Blend agricultural calcium lime compound before seeding."
                            : ph > 7.5
                            ? "Basic soil hardness detected. Inject pure bio-compost manure or gypsum power extracts."
                            : "pH balances are high-quality. Maintain current levels using organic mulch layers."
                          }
                        </p>
                      </div>

                      <div className="flex items-center gap-3 p-3 bg-white rounded-2xl border border-black/5 shadow-sm text-xs text-dark-green font-bold">
                        <span className="text-lg">📢</span>
                        <div>
                          <p className="font-extrabold uppercase text-[9px] text-[#1fa971] tracking-wider leading-none">Special Discount Bundle</p>
                          <p className="text-[10px] text-gray-400 mt-1">Get 15% off Organic NPK + Wheat HD2967 seed combos</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* GramMitra Advisor Chat Console */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-2xl relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#1fa971]/10 rounded-xl flex items-center justify-center text-primary-green">
                  <Send size={16} />
                </div>
                <div>
                  <h3 className="font-bold text-dark-green text-lg tracking-tight">GramMitra Expert Agronomist chat</h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">Real-time local crop guidance & consultation</p>
                </div>
              </div>

              {/* Chat Thread */}
              <div className="bg-beige/10 rounded-2xl p-6 h-64 overflow-y-auto space-y-4 border border-black/[0.02]">
                {chatHistory.map((msg, i) => (
                  <div key={i} className={cn("flex", msg.sender === 'user' ? "justify-end" : "justify-start")}>
                    <div className={cn(
                      "max-w-md p-4 rounded-2xl text-xs font-bold leading-relaxed",
                      msg.sender === 'user' 
                        ? "bg-dark-green text-white rounded-br-none" 
                        : "bg-white text-dark-green border border-black/5 shadow-sm rounded-bl-none"
                    )}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white p-3.5 rounded-2xl border border-black/5 shadow-sm flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100" />
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200" />
                    </div>
                  </div>
                )}
              </div>

              {/* Preset buttons to help farmers start chat */}
              <div className="flex flex-wrap gap-2 mt-4">
                {[
                  "What crops suit pH 6.5?",
                  "NPK dosage for Cotton?",
                  "Correcting soil acidity?"
                ].map((preset, i) => (
                  <button
                    key={i}
                    onClick={() => askMitra(preset)}
                    className="p-2 px-3.5 bg-beige/50 hover:bg-primary-green hover:text-white rounded-xl text-[9px] font-black uppercase tracking-wider transition-colors cursor-pointer border border-black/[0.03]"
                  >
                    {preset}
                  </button>
                ))}
              </div>

              {/* Input Box */}
              <form onSubmit={(e) => { e.preventDefault(); askMitra(chatInput); }} className="flex gap-3 mt-4">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask GramMitra AI about crop placement or fertilizer blends..."
                  className="flex-1 bg-beige/20 hover:bg-beige/40 focus:bg-white rounded-xl px-4 text-xs font-bold text-dark-green outline-none border border-black/5"
                />
                <button
                  type="submit"
                  className="p-3.5 bg-primary-green hover:bg-dark-green text-white rounded-xl transition-colors cursor-pointer flex items-center justify-center shrink-0 shadow-md shadow-primary-green/10"
                >
                  <Send size={16} />
                </button>
              </form>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
