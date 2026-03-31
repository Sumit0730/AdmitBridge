import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Globe, ArrowLeft, Mail, Lock, User, Building2, Users, UserCheck, GraduationCap } from 'lucide-react';
import { cn } from '../lib/utils';
import { UserRole } from '../types';

export default function AuthPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const role = (searchParams.get('role') as UserRole) || 'student';
  const [isLogin, setIsLogin] = useState(true);

  React.useEffect(() => {
    if (role === 'institute') {
      setIsLogin(true);
    }
  }, [role]);

  const roleConfig = {
    institute: { title: 'Institute', icon: Building2, color: 'text-blue-500', bg: 'bg-blue-50' },
    agent: { title: 'Agent', icon: Users, color: 'text-purple-500', bg: 'bg-purple-50' },
    counsellor: { title: 'Counsellor', icon: UserCheck, color: 'text-green-500', bg: 'bg-green-50' },
    student: { title: 'Student', icon: GraduationCap, color: 'text-orange-500', bg: 'bg-orange-50' },
    superadmin: { title: 'Superadmin', icon: Globe, color: 'text-black', bg: 'bg-gray-100' },
  };

  const config = roleConfig[role as keyof typeof roleConfig] || roleConfig.student;

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication
    if (role === ('institute' as UserRole)) navigate('/institute/dashboard');
    else if (role === ('superadmin' as UserRole)) navigate('/superadmin');
    else navigate(`/${role}/dashboard`); // Placeholder for others
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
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
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>
      </nav>

      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white rounded-[40px] shadow-xl border border-gray-100 p-10"
        >
          <div className="text-center mb-10">
            <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6", config.bg)}>
              <config.icon className={cn("w-8 h-8", config.color)} />
            </div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">
              {isLogin ? 'Welcome Back' : 'Get Started'}
            </h1>
            <p className="text-gray-500 text-sm">
              {isLogin 
                ? `Log in to your ${config.title} portal` 
                : `Create your ${config.title} account to get started`}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-black transition-all"
                    required
                  />
                </div>
              </div>
            )}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="email" 
                  placeholder="name@company.com"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-black transition-all"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-black transition-all"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-5 bg-black text-white rounded-2xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all mt-4"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          {role !== 'institute' && (
            <div className="mt-8 text-center">
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm font-bold text-gray-400 hover:text-black transition-colors"
              >
                {isLogin ? "Don't have an account? Sign up" : "Already have an account? Log in"}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
