import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Building2, Users, GraduationCap, UserCheck, ArrowRight, ShieldCheck, Zap, Globe, ChevronDown, LogIn, Plus } from 'lucide-react';
import { cn } from '../lib/utils';
import { useState } from 'react';

export default function LandingPage() {
  const navigate = useNavigate();

  const userTypes = [
    {
      title: 'Institutes',
      description: 'Create white-labeled onboarding flows for your students.',
      icon: Building2,
      role: 'institute',
      color: 'bg-blue-500',
    },
    {
      title: 'Agents',
      description: 'Manage student applications with a unified CRM.',
      icon: Users,
      role: 'agent',
      color: 'bg-purple-500',
    },
    {
      title: 'Counsellors',
      description: 'Guide students through their higher education journey.',
      icon: UserCheck,
      role: 'counsellor',
      color: 'bg-green-500',
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-100 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <Globe className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight">AdmitBridge</span>
        </div>
        <div className="hidden lg:flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-gray-400">
          <button onClick={() => navigate('/auth?role=institute')} className="hover:text-black transition-colors">For Institute</button>
          <button onClick={() => navigate('/auth?role=agent')} className="hover:text-black transition-colors">For Agent</button>
          <button onClick={() => navigate('/auth?role=counsellor')} className="hover:text-black transition-colors">For Counsellor</button>
          <button onClick={() => navigate('/auth?role=superadmin')} className="hover:text-black transition-colors">Superadmin</button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="px-6 pt-20 pb-32 max-w-7xl mx-auto w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 leading-[0.9]">
            UNIFYING INDIAN <br />
            <span className="text-gray-400">ADMISSIONS.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Connecting universities, agents, students, and schools on a single technology infrastructure. 
            The future of domestic higher education admissions is here.
          </p>
        </motion.div>
      </header>

      {/* User Type Selection */}
      <section id="offerings" className="px-6 py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto w-full">
          <div className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Choose your journey</h2>
            <p className="text-gray-500">Select the portal that matches your role in the ecosystem.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {userTypes.map((type, idx) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 bg-white rounded-3xl border border-gray-100 hover:border-black transition-all shadow-sm hover:shadow-xl flex flex-col"
              >
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-6 text-white", type.color)}>
                  <type.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{type.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {type.description}
                </p>
                
                {type.role === 'institute' ? (
                  <div className="flex flex-col gap-3 mt-auto">
                    <button 
                      onClick={() => navigate('/auth?role=institute')}
                      className="w-full py-4 bg-black text-white rounded-2xl font-bold hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                    >
                      Login to Portal <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => navigate(`/auth?role=${type.role}`)}
                    className="mt-auto w-full py-4 bg-black text-white rounded-2xl font-bold hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                  >
                    Enter Portal <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features / Why Us */}
      <section id="why" className="px-6 py-24 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl font-bold tracking-tight mb-8 leading-tight">
              Why AdmitBridge? <br />
              <span className="text-gray-400">Fixing a fragmented system.</span>
            </h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">DPDP Compliant</h4>
                  <p className="text-gray-500 text-sm">We prioritize privacy. No PII storage, just secure interaction tracking.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Unified Infrastructure</h4>
                  <p className="text-gray-500 text-sm">One platform for all stakeholders. No more navigating dozens of portals.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">White-Label Ready</h4>
                  <p className="text-gray-500 text-sm">Institutes can create their own branded experiences in minutes.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-gray-100 rounded-[40px] overflow-hidden">
              <img 
                src="https://picsum.photos/seed/education/800/800" 
                alt="Education" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 p-8 bg-white rounded-3xl shadow-2xl border border-gray-100 max-w-xs">
              <p className="text-sm font-medium italic text-gray-600">
                "AdmitBridge has transformed how we manage our 10,000+ student applications annually."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full" />
                <div>
                  <p className="text-xs font-bold">Director, Allen Institute</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-gray-100 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            <span className="font-bold">AdmitBridge</span>
          </div>
          <p className="text-sm text-gray-400">© 2026 AdmitBridge. All rights reserved.</p>
          <div className="flex gap-6 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-black">Privacy</a>
            <a href="#" className="hover:text-black">Terms</a>
            <a href="#" className="hover:text-black">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
