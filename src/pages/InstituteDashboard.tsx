import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  FileText, 
  BarChart3, 
  Settings, 
  ExternalLink, 
  Plus, 
  Search, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Eye,
  Users,
  Image as ImageIcon,
  Type as FontIcon,
  UserPlus,
  Upload
} from 'lucide-react';
import { cn } from '../lib/utils';
import { UserInteraction, Institute } from '../types';

const MOCK_INTERACTIONS: UserInteraction[] = [
  { userId: 'USR-001', step: 'receipt_uploaded', timestamp: '2026-03-30 08:30', details: 'IIT Bombay Application' },
  { userId: 'USR-002', step: 'form_completed', timestamp: '2026-03-30 08:15' },
  { userId: 'USR-003', step: 'listing_viewed', timestamp: '2026-03-30 07:45' },
  { userId: 'USR-004', step: 'applied', timestamp: '2026-03-30 07:20', details: 'BITS Pilani' },
  { userId: 'USR-005', step: 'form_started', timestamp: '2026-03-30 06:50' },
];

const FONTS = [
  { name: 'Inter', value: 'font-sans' },
  { name: 'Serif', value: 'font-serif' },
  { name: 'Mono', value: 'font-mono' },
  { name: 'Display', value: 'font-display' },
];

export default function InstituteDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [whiteLabelConfig, setWhiteLabelConfig] = useState<Institute>({
    id: 'INST-001',
    name: 'Allen Institute',
    primaryColor: '#000000',
    slug: 'allen',
    logo: 'https://picsum.photos/seed/allen-logo/100/100',
    fontFamily: 'font-sans',
    backgroundImage: 'https://picsum.photos/seed/bg-allen/1920/1080?blur=10'
  });

  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    stream: 'Engineering',
    score: ''
  });

  const [previewMode, setPreviewMode] = useState<'form' | 'listing'>('form');

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
            <span className="font-bold tracking-tight">Institute Portal</span>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Overview" 
            active={activeTab === 'overview'} 
            onClick={() => setActiveTab('overview')} 
          />
          <SidebarItem 
            icon={FileText} 
            label="Landing Page" 
            active={activeTab === 'landingpage'} 
            onClick={() => setActiveTab('landingpage')} 
          />
          <SidebarItem 
            icon={BarChart3} 
            label="User Reports" 
            active={activeTab === 'reports'} 
            onClick={() => setActiveTab('reports')} 
          />
        </nav>
        <div className="p-4 border-t border-gray-100">
          <div className="p-4 bg-gray-50 rounded-xl">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Current Plan</p>
            <p className="text-sm font-bold">Enterprise SaaS</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 bg-white border-b border-gray-100 px-8 flex items-center justify-between sticky top-0 z-10">
          <h2 className="font-bold text-lg capitalize">{activeTab === 'landingpage' ? 'Landing Page' : activeTab.replace('_', ' ')}</h2>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-gray-200 rounded-full" />
          </div>
        </header>

        <div className="p-8 max-w-6xl mx-auto">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard label="Total Onboarded" value="12,450" change="+12%" icon={Users} />
                <StatCard label="Forms Completed" value="8,920" change="+5%" icon={CheckCircle2} />
                <StatCard label="Applications Submitted" value="3,140" change="+18%" icon={FileText} />
              </div>
              
              <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="font-bold text-xl">Recent Activity</h3>
                  <button className="text-sm font-bold text-blue-600 hover:underline">View All</button>
                </div>
                <div className="space-y-4">
                  {MOCK_INTERACTIONS.slice(0, 5).map((item, idx) => (
                    <ActivityRow key={idx} item={item} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'landingpage' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-xl mb-6">Branding & Customization</h3>
                  <div className="space-y-6">
                    {/* Logo Upload */}
                    <div>
                      <label className="block text-sm font-bold text-gray-500 mb-2">Institute Logo</label>
                      <div className="flex items-center gap-4">
                        <img src={whiteLabelConfig.logo} alt="Logo" className="w-16 h-16 rounded-xl border border-gray-100 object-cover" />
                        <button className="px-4 py-2 border border-gray-200 rounded-lg text-xs font-bold hover:bg-gray-50 flex items-center gap-2">
                          <Upload className="w-3 h-3" /> Change Logo
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-500 mb-2">Institute Name</label>
                      <input 
                        type="text" 
                        value={whiteLabelConfig.name}
                        onChange={(e) => setWhiteLabelConfig({...whiteLabelConfig, name: e.target.value})}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-500 mb-2">Primary Color</label>
                        <div className="flex gap-2">
                          <input 
                            type="color" 
                            value={whiteLabelConfig.primaryColor}
                            onChange={(e) => setWhiteLabelConfig({...whiteLabelConfig, primaryColor: e.target.value})}
                            className="w-10 h-10 rounded-lg cursor-pointer"
                          />
                          <input 
                            type="text" 
                            value={whiteLabelConfig.primaryColor}
                            onChange={(e) => setWhiteLabelConfig({...whiteLabelConfig, primaryColor: e.target.value})}
                            className="flex-1 px-3 py-2 bg-gray-50 border border-gray-100 rounded-lg text-xs focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-500 mb-2">Font Style</label>
                        <select 
                          value={whiteLabelConfig.fontFamily}
                          onChange={(e) => setWhiteLabelConfig({...whiteLabelConfig, fontFamily: e.target.value})}
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-100 rounded-lg text-xs focus:outline-none"
                        >
                          {FONTS.map(f => <option key={f.value} value={f.value}>{f.name}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-500 mb-2">Background Image URL</label>
                      <div className="relative">
                        <ImageIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input 
                          type="text" 
                          value={whiteLabelConfig.backgroundImage}
                          onChange={(e) => setWhiteLabelConfig({...whiteLabelConfig, backgroundImage: e.target.value})}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-blue-500 text-sm"
                          placeholder="https://..."
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-500 mb-2">URL Slug</label>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400 text-xs">admitbridge.com/w/</span>
                        <input 
                          type="text" 
                          value={whiteLabelConfig.slug}
                          onChange={(e) => setWhiteLabelConfig({...whiteLabelConfig, slug: e.target.value})}
                          className="flex-1 px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-blue-500 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => window.open(`/w/${whiteLabelConfig.slug}`, '_blank')}
                    className="w-full mt-8 py-4 bg-black text-white rounded-xl font-bold flex items-center justify-center gap-2"
                  >
                    Publish Changes <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm h-full">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-xl">Live Preview</h3>
                    <div className="flex bg-gray-100 p-1 rounded-xl">
                      <button 
                        onClick={() => setPreviewMode('form')}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all",
                          previewMode === 'form' ? "bg-white shadow-sm text-black" : "text-gray-400"
                        )}
                      >
                        Form
                      </button>
                      <button 
                        onClick={() => setPreviewMode('listing')}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all",
                          previewMode === 'listing' ? "bg-white shadow-sm text-black" : "text-gray-400"
                        )}
                      >
                        Listing
                      </button>
                    </div>
                  </div>
                  <div className={cn("border border-gray-100 rounded-2xl overflow-hidden aspect-[9/16] relative", whiteLabelConfig.fontFamily)}>
                    {/* Mock Background */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center opacity-20" 
                      style={{ backgroundImage: `url(${whiteLabelConfig.backgroundImage})` }}
                    />
                    
                    <div className="relative z-10 h-full flex flex-col">
                      <div className="p-4 bg-white/80 backdrop-blur-sm border-b border-gray-100 flex items-center gap-2">
                        <img src={whiteLabelConfig.logo} className="w-6 h-6 rounded" alt="Preview Logo" />
                        <span className="text-xs font-bold">{whiteLabelConfig.name}</span>
                      </div>
                      
                      <div className="p-6 flex-1 overflow-y-auto custom-scrollbar">
                        {previewMode === 'form' ? (
                          <div className="space-y-4">
                            <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center mb-4">
                              <FileText className="w-5 h-5 text-gray-400" />
                            </div>
                            <div className="h-4 w-3/4 bg-gray-200 rounded mb-2" />
                            <div className="h-3 w-1/2 bg-gray-100 rounded mb-6" />
                            
                            <div className="space-y-3">
                              <div className="h-8 w-full bg-white/50 border border-gray-100 rounded-lg" />
                              <div className="h-8 w-full bg-white/50 border border-gray-100 rounded-lg" />
                              <div className="grid grid-cols-2 gap-2">
                                <div className="h-8 w-full bg-white/50 border border-gray-100 rounded-lg" />
                                <div className="h-8 w-full bg-white/50 border border-gray-100 rounded-lg" />
                              </div>
                              <div className="h-10 w-full bg-black rounded-lg flex items-center justify-center text-[10px] text-white font-bold" style={{ backgroundColor: whiteLabelConfig.primaryColor }}>
                                Find Colleges
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="flex items-center justify-between mb-4">
                              <div className="h-4 w-1/2 bg-gray-200 rounded" />
                              <div className="w-4 h-4 rounded-full bg-gray-100" />
                            </div>
                            {[1, 2].map(i => (
                              <div key={i} className="p-3 bg-white/80 border border-gray-100 rounded-xl shadow-sm">
                                <div className="flex gap-3 mb-3">
                                  <div className="w-10 h-10 bg-gray-100 rounded-lg" />
                                  <div className="flex-1 space-y-1">
                                    <div className="h-3 w-3/4 bg-gray-200 rounded" />
                                    <div className="h-2 w-1/2 bg-gray-100 rounded" />
                                  </div>
                                </div>
                                <div className="h-8 w-full rounded-lg flex items-center justify-center text-[8px] text-white font-bold" style={{ backgroundColor: whiteLabelConfig.primaryColor }}>
                                  Apply Now
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity z-20">
                      <button 
                        onClick={() => window.open(`/w/${whiteLabelConfig.slug}`, '_blank')}
                        className="px-4 py-2 bg-white rounded-full text-xs font-bold shadow-lg flex items-center gap-2"
                      >
                        <Eye className="w-3 h-3" /> View Full Page
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-xl">User Interactions</h3>
                  <p className="text-sm text-gray-500">Tracking user journey without PII storage.</p>
                </div>
                <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-bold hover:bg-gray-50">
                  Export CSV
                </button>
              </div>
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-xs font-bold text-gray-400 uppercase tracking-widest">
                  <tr>
                    <th className="px-8 py-4">User ID</th>
                    <th className="px-8 py-4">Current Step</th>
                    <th className="px-8 py-4">Last Interaction</th>
                    <th className="px-8 py-4">Details</th>
                    <th className="px-8 py-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {MOCK_INTERACTIONS.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-8 py-4 font-mono text-sm">{item.userId}</td>
                      <td className="px-8 py-4">
                        <StepBadge step={item.step} />
                      </td>
                      <td className="px-8 py-4 text-sm text-gray-500">{item.timestamp}</td>
                      <td className="px-8 py-4 text-sm font-medium">{item.details || '-'}</td>
                      <td className="px-8 py-4">
                        <button className="text-blue-600 hover:underline text-sm font-bold">Details</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function SidebarItem({ icon: Icon, label, active, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
        active ? "bg-black text-white" : "text-gray-500 hover:bg-gray-100 hover:text-black"
      )}
    >
      <Icon className="w-5 h-5" />
      {label}
    </button>
  );
}

function StatCard({ label, value, change, icon: Icon }: any) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
          <Icon className="w-5 h-5" />
        </div>
        <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">{change}</span>
      </div>
      <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-3xl font-extrabold tracking-tight">{value}</p>
    </div>
  );
}

function ActivityRow({ item }: { item: UserInteraction, key?: any }) {
  const icons = {
    form_started: Clock,
    form_completed: CheckCircle2,
    listing_viewed: Eye,
    applied: FileText,
    receipt_uploaded: Plus
  };
  const Icon = icons[item.step];

  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-bold">User <span className="font-mono">{item.userId}</span> {item.step.replace('_', ' ')}</p>
        <p className="text-xs text-gray-400">{item.timestamp}</p>
      </div>
      {item.details && (
        <span className="text-xs font-bold bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
          {item.details}
        </span>
      )}
    </div>
  );
}

function StepBadge({ step }: { step: UserInteraction['step'] }) {
  const styles = {
    form_started: "bg-gray-100 text-gray-500",
    form_completed: "bg-green-100 text-green-600",
    listing_viewed: "bg-blue-100 text-blue-600",
    applied: "bg-purple-100 text-purple-600",
    receipt_uploaded: "bg-orange-100 text-orange-600"
  };
  return (
    <span className={cn("text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full", styles[step])}>
      {step.replace('_', ' ')}
    </span>
  );
}
