import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  Upload, 
  Palette, 
  Link as LinkIcon, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2,
  Globe,
  Eye
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function InstituteOnboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [config, setConfig] = useState({
    name: '',
    logo: 'https://picsum.photos/seed/new-inst/100/100',
    primaryColor: '#3b82f6',
    slug: ''
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleFinish = () => {
    // In a real app, save to backend
    navigate('/institute/dashboard');
  };

  const steps = [
    { id: 1, label: 'Identity', icon: Building2 },
    { id: 2, label: 'Branding', icon: Upload },
    { id: 3, label: 'Theme', icon: Palette },
    { id: 4, label: 'Domain', icon: LinkIcon },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      {/* Header */}
      <nav className="p-6 flex items-center justify-between bg-white border-b border-gray-100">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => navigate('/')}
        >
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <Globe className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight">AdmitBridge</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Onboarding Progress</span>
          <div className="flex gap-1">
            {steps.map(s => (
              <div 
                key={s.id} 
                className={cn(
                  "h-1.5 w-8 rounded-full transition-all",
                  s.id <= step ? "bg-black" : "bg-gray-200"
                )} 
              />
            ))}
          </div>
        </div>
      </nav>

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Form Area */}
        <div className="flex-1 p-8 lg:p-20 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            {/* Horizontal Stepper */}
            <div className="flex items-center justify-between mb-16 relative">
              <div className="absolute top-5 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 z-0" />
              <div 
                className="absolute top-5 left-0 h-0.5 bg-black -translate-y-1/2 z-0 transition-all duration-500" 
                style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
              />
              {steps.map((s) => (
                <div key={s.id} className="relative z-10 flex flex-col items-center gap-3">
                  <div 
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 border-2",
                      s.id < step ? "bg-black border-black text-white" : 
                      s.id === step ? "bg-white border-black text-black scale-110 shadow-lg" : 
                      "bg-white border-gray-200 text-gray-400"
                    )}
                  >
                    {s.id < step ? <CheckCircle2 className="w-5 h-5" /> : <s.icon className="w-5 h-5" />}
                  </div>
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-widest transition-colors",
                    s.id <= step ? "text-black" : "text-gray-400"
                  )}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8">
                    <Building2 className="w-8 h-8 text-blue-600" />
                  </div>
                  <h1 className="text-4xl font-bold tracking-tight">What's your institute's name?</h1>
                  <p className="text-gray-500">This will be the primary name displayed on your white-label portal.</p>
                  <input 
                    type="text" 
                    placeholder="e.g. Allen Career Institute"
                    className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-black text-lg shadow-sm"
                    value={config.name}
                    onChange={(e) => setConfig({...config, name: e.target.value})}
                    autoFocus
                  />
                  <button 
                    disabled={!config.name}
                    onClick={nextStep}
                    className="w-full py-5 bg-black text-white rounded-2xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
                  >
                    Continue <ArrowRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mb-8">
                    <Upload className="w-8 h-8 text-purple-600" />
                  </div>
                  <h1 className="text-4xl font-bold tracking-tight">Upload your logo</h1>
                  <p className="text-gray-500">A professional logo builds trust with your students.</p>
                  
                  <div className="flex flex-col items-center gap-6 p-10 bg-white border-2 border-dashed border-gray-200 rounded-[40px] shadow-sm">
                    <img src={config.logo} alt="Preview" className="w-24 h-24 rounded-2xl object-cover shadow-md" />
                    <button className="px-6 py-3 bg-gray-100 rounded-xl text-sm font-bold hover:bg-gray-200 transition-all flex items-center gap-2">
                      <Upload className="w-4 h-4" /> Choose File
                    </button>
                  </div>

                  <div className="flex gap-4">
                    <button onClick={prevStep} className="flex-1 py-5 border border-gray-200 rounded-2xl font-bold flex items-center justify-center gap-2">
                      <ArrowLeft className="w-5 h-5" /> Back
                    </button>
                    <button onClick={nextStep} className="flex-[2] py-5 bg-black text-white rounded-2xl font-bold flex items-center justify-center gap-2">
                      Continue <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-8">
                    <Palette className="w-8 h-8 text-orange-600" />
                  </div>
                  <h1 className="text-4xl font-bold tracking-tight">Pick your brand color</h1>
                  <p className="text-gray-500">This color will be used for buttons and accents on your portal.</p>
                  
                  <div className="grid grid-cols-4 gap-4 mb-8">
                    {['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#000000', '#64748b'].map(c => (
                      <button 
                        key={c}
                        onClick={() => setConfig({...config, primaryColor: c})}
                        className={cn(
                          "w-full aspect-square rounded-2xl border-4 transition-all",
                          config.primaryColor === c ? "border-black scale-110" : "border-transparent"
                        )}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <button onClick={prevStep} className="flex-1 py-5 border border-gray-200 rounded-2xl font-bold flex items-center justify-center gap-2">
                      <ArrowLeft className="w-5 h-5" /> Back
                    </button>
                    <button onClick={nextStep} className="flex-[2] py-5 bg-black text-white rounded-2xl font-bold flex items-center justify-center gap-2">
                      Continue <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mb-8">
                    <LinkIcon className="w-8 h-8 text-green-600" />
                  </div>
                  <h1 className="text-4xl font-bold tracking-tight">Claim your URL</h1>
                  <p className="text-gray-500">Where students will access your portal.</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 p-4 bg-white border border-gray-200 rounded-2xl shadow-sm">
                      <span className="text-gray-400 font-medium">admitbridge.com/w/</span>
                      <input 
                        type="text" 
                        placeholder="your-institute"
                        className="flex-1 focus:outline-none font-bold"
                        value={config.slug}
                        onChange={(e) => setConfig({...config, slug: e.target.value.toLowerCase().replace(/\s+/g, '-')})}
                      />
                    </div>
                    <p className="text-xs text-gray-400 ml-2">Only lowercase letters, numbers, and hyphens.</p>
                  </div>

                  <div className="flex gap-4">
                    <button onClick={prevStep} className="flex-1 py-5 border border-gray-200 rounded-2xl font-bold flex items-center justify-center gap-2">
                      <ArrowLeft className="w-5 h-5" /> Back
                    </button>
                    <button 
                      disabled={!config.slug}
                      onClick={handleFinish} 
                      className="flex-[2] py-5 bg-black text-white rounded-2xl font-bold flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      Launch Portal <CheckCircle2 className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Preview Area */}
        <div className="hidden lg:flex flex-1 bg-white border-l border-gray-100 items-center justify-center p-20">
          <div className="w-full max-w-sm aspect-[9/16] bg-gray-50 rounded-[48px] border-[12px] border-gray-900 shadow-2xl relative overflow-hidden flex flex-col">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-30" />
            
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center gap-3 mb-10">
                <img src={config.logo} className="w-10 h-10 rounded-xl shadow-sm" alt="Logo" />
                <span className="font-bold text-sm tracking-tight">{config.name || 'Your Institute'}</span>
              </div>

              <div className="space-y-6">
                <div className="w-16 h-16 bg-gray-200 rounded-full animate-pulse" />
                <div className="space-y-2">
                  <div className="h-6 w-3/4 bg-gray-200 rounded animate-pulse" />
                  <div className="h-4 w-1/2 bg-gray-200 rounded animate-pulse" />
                </div>
                
                <div className="space-y-4 pt-10">
                  <div className="h-14 w-full bg-white border border-gray-200 rounded-2xl" />
                  <div className="h-14 w-full bg-white border border-gray-200 rounded-2xl" />
                  <div 
                    className="h-14 w-full rounded-2xl shadow-lg flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: config.primaryColor }}
                  >
                    Continue Journey
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 bg-white flex items-center justify-center">
              <div className="flex items-center gap-1 text-[10px] font-bold text-gray-300 uppercase tracking-widest">
                Powered by <Globe className="w-3 h-3" /> AdmitBridge
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
