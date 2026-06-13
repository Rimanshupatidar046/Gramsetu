import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, MicOff, Volume2, Sparkles, AlertCircle, Play, CheckCircle2, ShieldCheck, MapPin, Star, Award, Briefcase, FileText } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { MOCK_JOBS, MOCK_SCHEMES, Job, Scheme } from '../data/mockData';

interface VoiceAssistantProps {
  liteMode?: boolean;
}

export default function VoiceAssistant({ liteMode }: VoiceAssistantProps) {
  const { language, speak, stopSpeaking, isSpeaking } = useLanguage();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [assistantStatus, setAssistantStatus] = useState<'idle' | 'listening' | 'processing' | 'speaking'>('idle');
  const [resultType, setResultType] = useState<'jobs' | 'schemes' | 'general' | null>(null);
  const [matchedJobs, setMatchedJobs] = useState<Job[]>([]);
  const [matchedSchemes, setMatchedSchemes] = useState<Scheme[]>([]);
  const [errorMsg, setErrorMsg] = useState('');

  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = false;
        rec.interimResults = false;
        rec.lang = language === 'hi' ? 'hi-IN' : 'en-IN';

        rec.onstart = () => {
          setIsListening(true);
          setAssistantStatus('listening');
          setTranscript('');
          setAiResponse('');
          setResultType(null);
          setMatchedJobs([]);
          setMatchedSchemes([]);
          setErrorMsg('');
        };

        rec.onresult = async (event: any) => {
          const speechResult = event.results[0][0].transcript;
          setTranscript(speechResult);
          handleAssistantQuery(speechResult);
        };

        rec.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
          setAssistantStatus('idle');
          if (event.error === 'not-allowed') {
            setErrorMsg('Microphone permission denied. Try the Simulated Demo Journey below!');
          } else {
            setErrorMsg('Could not capture audio. Please try again or use the simulated buttons.');
          }
        };

        rec.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = rec;
      }
    }
  }, [language]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      stopSpeaking();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          setErrorMsg('Mic is already active or initializing. Please wait.');
        }
      } else {
        setErrorMsg('Web Speech API is not fully supported in this browser. Please use the simulated demo below!');
      }
    }
  };

  const handleAssistantQuery = async (queryText: string) => {
    setAssistantStatus('processing');
    try {
      const res = await fetch('/api/ai/voice-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: queryText }]
        })
      });

      const data = await res.json();
      setAiResponse(data.text);
      setResultType(data.type);

      // Map matching items
      if (data.type === 'jobs') {
        const found = MOCK_JOBS.filter(j => data.items.includes(j.id));
        setMatchedJobs(found.length > 0 ? found : MOCK_JOBS.slice(0, 3));
      } else if (data.type === 'schemes') {
        const found = MOCK_SCHEMES.filter(s => data.items.includes(s.id));
        setMatchedSchemes(found.length > 0 ? found : MOCK_SCHEMES.slice(0, 2));
      }

      setAssistantStatus('speaking');
      speak(data.text);

      // Auto check synthesis end to revert status to idle
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        const checkSpeech = setInterval(() => {
          if (!window.speechSynthesis.speaking) {
            setAssistantStatus('idle');
            clearInterval(checkSpeech);
          }
        }, 500);
      }
    } catch (e) {
      console.error('API query failure:', e);
      setAssistantStatus('idle');
      setErrorMsg('Failed to process AI response. Running offline matching instead.');
    }
  };

  // Run the premium Hackathon WOW Demo Journey
  const runWowDemo = () => {
    stopSpeaking();
    setIsListening(false);
    setAssistantStatus('listening');
    setTranscript('Loading Demo...');
    setAiResponse('');
    setResultType(null);
    setMatchedJobs([]);
    setMatchedSchemes([]);
    setErrorMsg('');

    // Step 1: User speaks query in Hindi
    setTimeout(() => {
      setTranscript('मुझे 10 किमी के अंदर काम चाहिए (Mujhe 10 km ke andar kaam chahiye)');
      setAssistantStatus('processing');

      // Step 2: AI processes and responds
      setTimeout(() => {
        const voiceText = "मुझे आपके १० किलोमीटर के दायरे में ४ उपयुक्त नौकरियाँ मिली हैं। जैसे कि राजेश कुमार के यहाँ ट्रैक्टर चालक और अमित सिंह के यहाँ डेयरी फार्म सहायक।";
        setAiResponse(voiceText);
        setResultType('jobs');
        
        // Map matching jobs within 10 km
        const foundJobs = MOCK_JOBS.filter(j => ['job-1', 'job-2', 'job-3', 'job-5'].includes(j.id));
        setMatchedJobs(foundJobs);
        
        setAssistantStatus('speaking');
        speak(voiceText, 'hi'); // Force Hindi audio response

        // Synthesis monitor
        if (typeof window !== 'undefined' && window.speechSynthesis) {
          const checkSpeech = setInterval(() => {
            if (!window.speechSynthesis.speaking) {
              setAssistantStatus('idle');
              clearInterval(checkSpeech);
            }
          }, 500);
        }
      }, 1500);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Voice Core Console */}
      <div className="glass rounded-[2.5rem] border border-white/60 p-8 flex flex-col items-center text-center space-y-6 relative overflow-hidden">
        
        {/* Soft glowing ambient lighting for premium assistant look */}
        {!liteMode && (
          <div className="absolute inset-0 pointer-events-none -z-10">
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-[100px] transition-colors duration-1000 ${
              assistantStatus === 'listening' ? 'bg-red-400/10' :
              assistantStatus === 'processing' ? 'bg-amber-400/10' :
              assistantStatus === 'speaking' ? 'bg-primary-green/10' : 'bg-emerald-950/5'
            }`} />
          </div>
        )}

        {/* State Banner */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full border bg-white/40 text-[10px] font-black uppercase tracking-wider text-dark-green">
          <Sparkles size={11} className="text-primary-green animate-pulse" />
          <span>Language: Hindi + English Auto Switch</span>
        </div>

        {/* Waves animation during active speech/record */}
        <div className="h-12 flex items-center justify-center gap-1.5 w-60">
          {assistantStatus === 'listening' && (
            <div className="flex items-center gap-1">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: [12, 40, 12] }}
                  transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.08 }}
                  className="w-1.5 bg-red-500 rounded-full"
                />
              ))}
            </div>
          )}
          {assistantStatus === 'speaking' && (
            <div className="flex items-center gap-1">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: [12, 32, 12] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                  className="w-1.5 bg-primary-green rounded-full"
                />
              ))}
            </div>
          )}
          {assistantStatus === 'processing' && (
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-8 h-8 border-4 border-amber-400 border-t-transparent rounded-full"
            />
          )}
          {assistantStatus === 'idle' && (
            <div className="flex items-center gap-1 opacity-25">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-1.5 h-3 bg-dark-green rounded-full" />
              ))}
            </div>
          )}
        </div>

        {/* Giant Micro Card Toggle */}
        <div className="relative group">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleListening}
            className={`w-28 h-28 rounded-full flex items-center justify-center shadow-2xl transition-all cursor-pointer relative z-10 ${
              assistantStatus === 'listening' ? 'bg-red-500 text-white' :
              assistantStatus === 'processing' ? 'bg-amber-500 text-white' :
              assistantStatus === 'speaking' ? 'bg-primary-green text-white' : 'bg-dark-green text-white hover:bg-primary-green'
            }`}
          >
            {isListening ? <MicOff size={40} /> : <Mic size={40} />}
          </motion.button>
          {/* Animated pulse ring */}
          {assistantStatus !== 'idle' && (
            <div className={`absolute inset-0 rounded-full scale-125 animate-ping opacity-15 pointer-events-none ${
              assistantStatus === 'listening' ? 'bg-red-500' :
              assistantStatus === 'processing' ? 'bg-amber-500' : 'bg-primary-green'
            }`} />
          )}
        </div>

        <div className="space-y-1">
          <h3 className="text-sm font-black uppercase text-dark-green tracking-wider">
            {assistantStatus === 'listening' ? 'Listening... Speak Now' :
             assistantStatus === 'processing' ? 'AI is processing query...' :
             assistantStatus === 'speaking' ? 'AI is speaking response...' : 'Press and Speak / दबाएं और बोलें'}
          </h3>
          <p className="text-[11px] font-semibold text-dark-green/60">
            {language === 'hi' ? 'बोलिए "मुझे पास में ट्रैक्टर चलाने का काम चाहिए"' : 'Try speaking "Show me government schemes near me"'}
          </p>
        </div>

        {/* Display Error Message */}
        {errorMsg && (
          <div className="flex items-center gap-2 text-xs font-bold text-red-500 bg-red-50 border border-red-200 px-4 py-2.5 rounded-xl max-w-md">
            <AlertCircle size={14} className="shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Transcript Dialogue Bubbles */}
        <AnimatePresence>
          {transcript && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="w-full border-t border-emerald-950/5 pt-6 space-y-4"
            >
              {/* User Voice transcript card */}
              <div className="flex items-start gap-3 text-left">
                <div className="w-8 h-8 rounded-full bg-emerald-950/5 flex items-center justify-center text-xs shrink-0 select-none">👤</div>
                <div className="bg-emerald-950/5 p-3 rounded-2xl text-xs font-bold text-dark-green max-w-[80%]">
                  <p className="text-[9px] font-black uppercase tracking-wider text-dark-green/45 mb-0.5">Spoken query</p>
                  {transcript}
                </div>
              </div>

              {/* AI Dialogue Response card */}
              {aiResponse && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-row-reverse items-start gap-3 text-left"
                >
                  <div className="w-8 h-8 rounded-full bg-primary-green text-white flex items-center justify-center text-xs shrink-0 select-none">🤖</div>
                  <div className="bg-primary-green text-white p-4.5 rounded-2xl text-xs font-extrabold max-w-[80%] shadow-md shadow-primary-green/10 relative">
                    <p className="text-[9px] font-black uppercase tracking-wider text-white/65 mb-1 flex items-center gap-1">
                      <Sparkles size={9} /> Assistant Response
                    </p>
                    {aiResponse}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* WOW Demo Flow Control Panel */}
      <div className="bg-[#2F7D32]/5 border border-[#2F7D32]/10 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center gap-4 text-left">
          <div className="w-12 h-12 bg-linear-to-br from-amber-400 to-orange-500 text-white rounded-2xl flex items-center justify-center text-xl shadow-md">
            🏆
          </div>
          <div>
            <h4 className="font-display font-black text-dark-green text-sm">WOW Hackathon Demo Journey</h4>
            <p className="text-xs text-dark-green/60 font-semibold mt-0.5">Click to simulate the full voice search in Hindi and see the AI instantly reply.</p>
          </div>
        </div>
        <button
          onClick={runWowDemo}
          className="group px-6 py-3.5 bg-linear-to-r from-[#2F7D32] to-emerald-700 text-white font-black text-xs uppercase tracking-widest rounded-2xl transition-all flex items-center gap-2 cursor-pointer shadow-md hover:shadow-lg active:scale-95"
        >
          <Play size={12} fill="currentColor" /> Run Demo Query
        </button>
      </div>

      {/* Query Results display */}
      <AnimatePresence>
        {resultType && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="space-y-4"
          >
            <h3 className="text-sm font-black uppercase text-dark-green tracking-widest border-b pb-2 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-primary-green" /> Matching Opportunities Found
            </h3>

            {resultType === 'jobs' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {matchedJobs.map((job) => (
                  <motion.div
                    key={job.id}
                    className="glass relative p-6 rounded-[2rem] border border-white/60 flex flex-col justify-between overflow-hidden shadow-md"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-primary-green to-emerald-700" />
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-primary-green/10 text-[9px] font-black uppercase text-primary-green rounded-full">
                          <Briefcase size={9} /> {job.category}
                        </span>
                        <div className="flex gap-1.5">
                          {job.verified && (
                            <span className="text-[9px] font-black text-primary-green bg-emerald-50 border border-primary-green/10 px-2 rounded-md flex items-center gap-0.5">
                              <ShieldCheck size={10} fill="currentColor" className="text-primary-green fill-emerald-50" /> VERIFIED
                            </span>
                          )}
                          {job.trusted && (
                            <span className="text-[9px] font-black text-amber-600 bg-amber-50 border border-amber-200 px-2 rounded-md flex items-center gap-0.5">
                              <Award size={10} /> TRUSTED
                            </span>
                          )}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-base font-display font-black text-dark-green">{job.title}</h4>
                        <div className="flex items-center gap-1.5 text-xs text-dark-green/60 font-semibold mt-0.5">
                          <span>{job.employer}</span>
                          <span className="flex items-center gap-0.5 text-amber-500 font-bold"><Star size={10} fill="currentColor" /> {job.rating}</span>
                        </div>
                      </div>

                      <p className="text-xs text-dark-green/70 font-medium line-clamp-2">{job.description}</p>

                      <div className="flex justify-between items-center pt-3 border-t border-emerald-950/5 text-xs font-black text-dark-green">
                        <div className="flex items-center gap-1">
                          <MapPin size={12} className="text-primary-green" />
                          <span>{job.location} ({job.distance})</span>
                        </div>
                        <p className="text-primary-green tracking-tight">{job.salary}</p>
                      </div>
                    </div>

                    <button 
                      onClick={() => alert(`Applied for ${job.title} successfully!`)}
                      className="mt-5 py-2.5 bg-dark-green hover:bg-primary-green text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all cursor-pointer"
                    >
                      Apply Now
                    </button>
                  </motion.div>
                ))}
              </div>
            )}

            {resultType === 'schemes' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {matchedSchemes.map((scheme) => (
                  <div
                    key={scheme.id}
                    className="glass relative p-6 rounded-[2rem] border border-white/60 flex flex-col justify-between overflow-hidden shadow-md"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-[#2F7D32] to-emerald-800" />
                    <div className="space-y-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-primary-green/10 text-[9px] font-black uppercase text-primary-green rounded-full">
                        <FileText size={9} /> {scheme.category.replace('_', ' ')}
                      </span>

                      <div>
                        <h4 className="text-base font-display font-black text-dark-green">{scheme.title}</h4>
                        <div className="mt-2.5 bg-emerald-50/50 border border-primary-green/15 rounded-xl p-3">
                          <p className="text-[9px] font-black uppercase text-primary-green tracking-wider">Benefits / मुख्य लाभ</p>
                          <p className="text-xs font-extrabold text-dark-green mt-0.5 leading-snug">{scheme.benefits}</p>
                        </div>
                      </div>

                      <p className="text-xs text-dark-green/70 font-medium line-clamp-2">{scheme.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-5">
                      <button
                        onClick={() => alert('Opening details...')}
                        className="py-2 bg-white hover:bg-emerald-50 text-[#2F7D32] border border-[#2F7D32]/25 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer"
                      >
                        Check Eligibility
                      </button>
                      <button
                        onClick={() => alert('Redirecting...')}
                        className="py-2 bg-dark-green hover:bg-primary-green text-white rounded-xl text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer"
                      >
                        Apply Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
