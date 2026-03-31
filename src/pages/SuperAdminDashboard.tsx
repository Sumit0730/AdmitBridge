import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Shield, Globe, Users, Building2, BarChart3, Settings, LogOut } from 'lucide-react';
import { cn } from '../lib/utils';

export default function SuperAdminDashboard() {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen bg-black text-white font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 flex flex-col">
        <div className="p-8">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <Shield className="w-6 h-6 text-blue-500" />
            <span className="font-bold text-xl tracking-tighter">ADMIT BRIDGE</span>
          </div>
          <p className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em] mt-2">Superadmin</p>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          <NavItem icon={Globe} label="Network Overview" active />
          <NavItem icon={Building2} label="Institutes" />
          <NavItem icon={Users} label="Global Users" />
          <NavItem icon={BarChart3} label="Revenue" />
          <NavItem icon={Settings} label="System Config" />
        </nav>

        <div className="p-8">
          <button className="flex items-center gap-2 text-sm font-bold text-red-500 hover:text-red-400 transition-colors">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-12 overflow-y-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-2">Network Health</h1>
          <p className="text-gray-500">Monitoring all active nodes and transactions across the AdmitBridge infrastructure.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <MetricCard label="Active Institutes" value="142" trend="+4" />
          <MetricCard label="Total Students" value="2.4M" trend="+12k" />
          <MetricCard label="Daily Applications" value="8,420" trend="+840" />
          <MetricCard label="System Uptime" value="99.98%" trend="Stable" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-8 bg-white/5 rounded-[32px] border border-white/10">
            <h3 className="font-bold text-xl mb-6">Recent Institute Onboarding</h3>
            <div className="space-y-4">
              <InstituteRow name="Allen Career Institute" status="active" users="1.2M" />
              <InstituteRow name="Resonance Eduventures" status="active" users="840k" />
              <InstituteRow name="Aakash Institute" status="pending" users="-" />
              <InstituteRow name="FIITJEE" status="active" users="450k" />
            </div>
          </div>

          <div className="p-8 bg-white/5 rounded-[32px] border border-white/10">
            <h3 className="font-bold text-xl mb-6">Global Application Flow</h3>
            <div className="aspect-video bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
              <p className="text-gray-500 text-sm font-mono">[ Real-time Flow Visualization ]</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon: Icon, label, active }: any) {
  return (
    <button className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
      active ? "bg-white text-black" : "text-gray-500 hover:text-white hover:bg-white/5"
    )}>
      <Icon className="w-5 h-5" />
      {label}
    </button>
  );
}

function MetricCard({ label, value, trend }: any) {
  return (
    <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-3xl font-bold tracking-tight mb-2">{value}</p>
      <span className="text-[10px] font-bold text-blue-500 bg-blue-500/10 px-2 py-1 rounded-full">{trend}</span>
    </div>
  );
}

function InstituteRow({ name, status, users }: any) {
  return (
    <div className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-white/10 rounded-xl" />
        <div>
          <p className="font-bold text-sm">{name}</p>
          <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">{status}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-bold">{users}</p>
        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Users</p>
      </div>
    </div>
  );
}
