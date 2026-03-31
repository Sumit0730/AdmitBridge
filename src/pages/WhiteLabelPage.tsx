import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  ArrowRight, 
  Search, 
  MapPin, 
  Star, 
  IndianRupee, 
  Upload, 
  FileCheck,
  ChevronRight,
  Info,
  Download,
  Eye,
  Bookmark,
  BookmarkCheck,
  X,
  Filter,
  Calendar,
  Clock,
  Building
} from 'lucide-react';
import { cn } from '../lib/utils';
import { College } from '../types';

const COLLEGES: College[] = [
  {
    id: '1',
    name: 'IIT Bombay',
    location: 'Mumbai, Maharashtra',
    city: 'Mumbai',
    state: 'Maharashtra',
    description: 'Premier engineering institute in India known for excellence in research and technology.',
    isClient: true,
    logo: 'https://picsum.photos/seed/iitb/100/100',
    image: 'https://picsum.photos/seed/iitb-campus/800/400',
    fees: '2.5L',
    rating: 4.9,
    establishmentYear: 1958,
    courses: ['B.Tech CSE', 'B.Tech Mechanical', 'M.Tech AI'],
    entranceExams: ['JEE Advanced', 'GATE'],
    deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
    brochureUrl: '#',
    fullDetails: 'Indian Institute of Technology Bombay is a public technical and research university located in Powai, Mumbai, India. IIT Bombay is ranked as the top university in India and is known for its rigorous academic programs and world-class research facilities.'
  },
  {
    id: '2',
    name: 'BITS Pilani',
    location: 'Pilani, Rajasthan',
    city: 'Pilani',
    state: 'Rajasthan',
    description: 'Top-tier private technical university with a strong focus on innovation.',
    isClient: true,
    logo: 'https://picsum.photos/seed/bits/100/100',
    image: 'https://picsum.photos/seed/bits-campus/800/400',
    fees: '4.5L',
    rating: 4.8,
    establishmentYear: 1964,
    courses: ['B.E. Computer Science', 'B.E. Electrical', 'MBA'],
    entranceExams: ['BITSAT', 'CAT'],
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
    brochureUrl: '#',
    fullDetails: 'Birla Institute of Technology & Science, Pilani is a private deemed university in Pilani, India. It focuses primarily on higher education in engineering and the sciences and on its management program.'
  },
  {
    id: '3',
    name: 'Delhi University',
    location: 'New Delhi, Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    description: 'One of the oldest and most prestigious universities in India.',
    isClient: false,
    logo: 'https://picsum.photos/seed/du/100/100',
    image: 'https://picsum.photos/seed/du-campus/800/400',
    fees: '20k',
    rating: 4.5,
    establishmentYear: 1922,
    courses: ['B.A. Economics', 'B.Com Hons', 'M.A. English'],
    entranceExams: ['CUET'],
    deadline: new Date(Date.now() + 0.5 * 24 * 60 * 60 * 1000).toISOString(), // Closing today
    brochureUrl: '#',
    fullDetails: 'The University of Delhi, informally known as Delhi University, is a collegiate central university located in New Delhi, India. It was founded in 1922 by an Act of the Central Legislative Assembly and is recognized as an Institute of Eminence by the University Grants Commission.'
  },
  {
    id: '4',
    name: 'VIT Vellore',
    location: 'Vellore, Tamil Nadu',
    city: 'Vellore',
    state: 'Tamil Nadu',
    description: 'Leading private engineering college with global exposure.',
    isClient: true,
    logo: 'https://picsum.photos/seed/vit/100/100',
    image: 'https://picsum.photos/seed/vit-campus/800/400',
    fees: '1.9L',
    rating: 4.3,
    establishmentYear: 1984,
    courses: ['B.Tech IT', 'B.Tech ECE', 'B.Arch'],
    entranceExams: ['VITEEE'],
    deadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    brochureUrl: '#',
    fullDetails: 'Vellore Institute of Technology is a private deemed university located in Vellore, Tamil Nadu, India. Founded in 1984, as Vellore Engineering College, by G. Viswanathan, the institution offers 66 Undergraduate, 58 Postgraduate, 15 Integrated, 2 Research and 2 M.Tech (by Research) programs.'
  }
];

const QUESTIONS = [
  {
    title: "Education & Interest",
    questions: [
      { label: "Education level", options: ["UG", "PG", "Diploma", "Certification"] },
      { label: "Degree level", options: ["UG", "PG"] },
      { label: "Field / Stream of interest", options: ["Engineering", "Medical", "Management", "Law", "Design", "Arts", "Commerce"] },
      { label: "Preferred course/programme", placeholder: "e.g. B.Tech, MBA, etc." },
    ]
  },
  {
    title: "Academic Background",
    questions: [
      { label: "Class 12 status", options: ["Appearing", "Passed"] },
      { label: "Class 12 board", placeholder: "e.g. CBSE, ICSE, State Board" },
      { label: "Class 12 marks", placeholder: "Percentage or CGPA" },
      { label: "Class 10 marks", placeholder: "Percentage or CGPA" },
    ]
  },
  {
    title: "Graduation Details",
    questions: [
      { label: "Graduation status", options: ["Pursuing", "Completed"] },
      { label: "Graduation degree", placeholder: "e.g. B.Sc, B.Com" },
      { label: "Graduation stream", placeholder: "e.g. Science, Commerce" },
      { label: "Graduation marks / CGPA", placeholder: "Enter marks" },
    ]
  },
  {
    title: "Entrance Exams",
    questions: [
      { label: "Entrance exam status", options: ["Taken", "Not taken", "Planning"] },
      { label: "Entrance exam(s)", options: ["JEE", "NEET", "CUET", "CAT", "CLAT", "Other"] },
      { label: "Score/Rank", placeholder: "Enter your score" },
      { label: "Exam attempt year", placeholder: "e.g. 2025" },
    ]
  },
  {
    title: "Preferences & Admissions",
    questions: [
      { label: "Planned exam (if applicable)", placeholder: "Name of exam" },
      { label: "Admission preference", options: ["Entrance", "Merit", "Management", "Not sure"] },
      { label: "Interested in counselling-based admissions", options: ["Yes", "No"] },
      { label: "Preferred location", options: ["State", "City", "Region", "Pan India", "Auto-detect"] },
    ]
  },
  {
    title: "Location & Mode",
    questions: [
      { label: "Willingness to relocate", options: ["Yes", "No", "Maybe"] },
      { label: "Domicile state", placeholder: "Enter state" },
      { label: "Preferred college type", options: ["Private", "Government", "Deemed", "Any"] },
      { label: "Preferred mode", options: ["Full-time", "Distance", "Online", "Hybrid"] },
    ]
  },
  {
    title: "Budget & Factors",
    questions: [
      { label: "Budget/Fee range (annual)", options: ["Under 1L", "1L - 3L", "3L - 5L", "Above 5L"] },
      { label: "Decision factors", options: ["Placements", "Fees", "Location", "Ranking", "Campus", "Curriculum"] },
    ]
  }
];

interface FormFieldProps {
  label: string;
  options?: string[];
  placeholder?: string;
  key?: React.Key;
}

function FormField({ label, options, placeholder }: FormFieldProps) {
  return (
    <div className="space-y-3">
      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">{label}</label>
      {options ? (
        <div className="grid grid-cols-2 gap-2">
          {options.map((opt) => (
            <button key={opt} className="px-3 py-3 border border-gray-100 rounded-xl text-xs font-medium hover:border-black hover:bg-black hover:text-white transition-all text-left">
              {opt}
            </button>
          ))}
        </div>
      ) : (
        <input 
          type="text" 
          placeholder={placeholder}
          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-black text-sm"
        />
      )}
    </div>
  );
}

export default function WhiteLabelPage() {
  const navigate = useNavigate();
  const { slug } = useParams();
  const [step, setStep] = useState<'intro' | 'form' | 'listing' | 'apply' | 'receipt'>('intro');
  const [formStep, setFormStep] = useState(0);
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null);
  const [quickViewCollege, setQuickViewCollege] = useState<College | null>(null);
  const [shortlist, setShortlist] = useState<string[]>([]);
  const [receiptUploaded, setReceiptUploaded] = useState(false);
  const [filters, setFilters] = useState({
    exam: '',
    degree: '',
    branch: '',
    state: '',
    city: '',
    mode: '',
    feeRange: ''
  });

  const toggleShortlist = (id: string) => {
    setShortlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  // Mock institute data based on slug
  const institute = {
    name: slug === 'allen' ? 'Allen Institute' : 'Resonance',
    color: slug === 'allen' ? '#000000' : '#0052cc',
    logo: slug === 'allen' ? 'https://picsum.photos/seed/allen-logo/100/100' : 'https://picsum.photos/seed/res-logo/100/100',
    font: slug === 'allen' ? 'font-sans' : 'font-serif',
    bg: slug === 'allen' ? 'https://picsum.photos/seed/bg-allen/1920/1080?blur=10' : 'https://picsum.photos/seed/bg-res/1920/1080?blur=10'
  };

  return (
    <div className={cn("min-h-screen bg-white text-gray-900 relative", institute.font)}>
      {/* Background Image */}
      <div 
        className="fixed inset-0 bg-cover bg-center opacity-10 pointer-events-none" 
        style={{ backgroundImage: `url(${institute.bg})` }}
      />
      
      {/* Header */}
      <header className="px-6 py-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-20">
        <div 
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <img src={institute.logo} className="w-10 h-10 rounded-xl object-cover" alt="Logo" />
          <span className="font-bold tracking-tight">{institute.name}</span>
        </div>
        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">
          Student Portal
        </div>
      </header>

      <main className="px-6 py-12 relative z-10">
        <AnimatePresence mode="wait">
          {step === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center max-w-3xl mx-auto pt-12"
            >
              <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight mb-4">Welcome to {institute.name}</h1>
              <p className="text-gray-500 mb-10 text-lg">
                Let's find the perfect college for you. Fill out a quick questionnaire to get personalized recommendations.
              </p>
              <button 
                onClick={() => setStep('form')}
                className="px-10 py-5 bg-black text-white rounded-full font-bold hover:scale-105 transition-all flex items-center gap-2 mx-auto"
                style={{ backgroundColor: institute.color }}
              >
                Start Questionnaire <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {step === 'form' && (
            <motion.div
              key={`form-${formStep}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 max-w-[1400px] mx-auto bg-white p-10 rounded-[40px] border border-gray-100 shadow-2xl shadow-black/5"
            >
              <div className="flex items-center justify-between border-b border-gray-50 pb-6">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight mb-2">{QUESTIONS[formStep].title}</h2>
                  <p className="text-gray-400 text-sm font-medium">Step {formStep + 1} of {QUESTIONS.length}</p>
                </div>
                <div className="flex gap-1.5">
                  {QUESTIONS.map((_, i) => (
                    <div 
                      key={i} 
                      className={cn(
                        "h-1.5 w-6 rounded-full transition-all duration-500",
                        i <= formStep ? "bg-black" : "bg-gray-100"
                      )}
                      style={{ backgroundColor: i <= formStep ? institute.color : undefined }}
                    />
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 py-4">
                {QUESTIONS[formStep].questions.map((q, idx) => (
                  <FormField key={idx} label={q.label} options={q.options} placeholder={q.placeholder} />
                ))}
              </div>

              <div className="flex gap-4">
                {formStep > 0 && (
                  <button 
                    onClick={() => setFormStep(prev => prev - 1)}
                    className="flex-1 py-5 border border-gray-200 rounded-2xl font-bold hover:bg-gray-50 transition-all"
                  >
                    Back
                  </button>
                )}
                <button 
                  onClick={() => {
                    if (formStep < QUESTIONS.length - 1) {
                      setFormStep(prev => prev + 1);
                    } else {
                      setStep('listing');
                    }
                  }}
                  className="flex-[2] py-5 bg-black text-white rounded-2xl font-bold hover:opacity-90 transition-all"
                  style={{ backgroundColor: institute.color }}
                >
                  {formStep < QUESTIONS.length - 1 ? 'Next Step' : 'Find Colleges'}
                </button>
              </div>
            </motion.div>
          )}

          {step === 'listing' && (
            <motion.div
              key="listing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8 max-w-[1400px] mx-auto"
            >
              <div className="flex flex-col lg:flex-row gap-10">
                {/* Sidebar Filters */}
                <aside className="w-full lg:w-80 space-y-6">
                  <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm sticky top-24">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-2 font-bold text-xl">
                        <Filter className="w-5 h-5" /> Filters
                      </div>
                      <button 
                        onClick={() => setFilters({ exam: '', degree: '', branch: '', state: '', city: '', mode: '', feeRange: '' })}
                        className="text-[10px] font-bold text-gray-400 hover:text-black uppercase tracking-widest transition-colors"
                      >
                        Reset
                      </button>
                    </div>
                    
                    <div className="space-y-8">
                      <FilterGroup 
                        label="Entrance Exam" 
                        options={['JEE Advanced', 'BITSAT', 'CUET', 'VITEEE']} 
                        value={filters.exam}
                        onChange={(v) => setFilters({...filters, exam: v})}
                      />
                      <FilterGroup 
                        label="Degree" 
                        options={['B.Tech', 'B.E.', 'B.A.', 'B.Com']} 
                        value={filters.degree}
                        onChange={(v) => setFilters({...filters, degree: v})}
                      />
                      <FilterGroup 
                        label="State" 
                        options={['Maharashtra', 'Rajasthan', 'Delhi', 'Tamil Nadu']} 
                        value={filters.state}
                        onChange={(v) => setFilters({...filters, state: v})}
                      />
                      <FilterGroup 
                        label="Fee Range" 
                        options={['Under 1L', '1L - 3L', 'Above 3L']} 
                        value={filters.feeRange}
                        onChange={(v) => setFilters({...filters, feeRange: v})}
                      />
                    </div>
                  </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1 space-y-10">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                      <h2 className="text-4xl font-extrabold tracking-tight mb-2">College Discovery</h2>
                      <p className="text-gray-400 font-medium">Personalized recommendations based on your profile</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-gray-500 bg-white px-5 py-3 rounded-2xl border border-gray-100 shadow-sm">
                        <Bookmark className="w-4 h-4 text-orange-500" /> {shortlist.length} Shortlisted
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-gray-500 bg-white px-5 py-3 rounded-2xl border border-gray-100 shadow-sm">
                        <Building className="w-4 h-4 text-blue-500" /> 1,240 Institutes
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6">
                    {COLLEGES.filter(c => {
                      if (filters.exam && !c.entranceExams.includes(filters.exam)) return false;
                      if (filters.state && c.state !== filters.state) return false;
                      return true;
                    }).map((college) => (
                      <CollegeCard 
                        key={college.id} 
                        college={college} 
                        isShortlisted={shortlist.includes(college.id)}
                        onShortlist={() => toggleShortlist(college.id)}
                        onQuickView={() => setQuickViewCollege(college)}
                        onAction={() => {
                          if (college.isClient) {
                            setSelectedCollege(college);
                            setStep('apply');
                          } else {
                            window.open('https://example.com/college', '_blank');
                          }
                        }}
                        accentColor={institute.color}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'apply' && selectedCollege && (
            <motion.div
              key="apply"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gray-50 p-8 rounded-[40px] border border-gray-100"
            >
              <div className="flex items-center gap-4 mb-8">
                <img src={selectedCollege.logo} alt={selectedCollege.name} className="w-16 h-16 rounded-2xl" />
                <div>
                  <h2 className="text-2xl font-bold">{selectedCollege.name}</h2>
                  <p className="text-gray-500 text-sm">{selectedCollege.location}</p>
                </div>
              </div>
              
              <div className="space-y-6 mb-10">
                <div className="p-6 bg-white rounded-3xl border border-gray-100">
                  <h4 className="font-bold mb-2 flex items-center gap-2">
                    <Info className="w-4 h-4 text-blue-500" /> Application Process
                  </h4>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    You will be redirected to the college portal to complete your application and payment. 
                    Once done, return here to upload your payment receipt for verification.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <button 
                  onClick={() => window.open('https://example.com/apply', '_blank')}
                  className="w-full py-5 bg-black text-white rounded-2xl font-bold flex items-center justify-center gap-2"
                  style={{ backgroundColor: institute.color }}
                >
                  Go to Application Portal <ChevronRight className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setStep('receipt')}
                  className="w-full py-5 border border-gray-200 bg-white rounded-2xl font-bold hover:bg-gray-50 transition-all"
                >
                  I've completed the payment
                </button>
              </div>
            </motion.div>
          )}

          {step === 'receipt' && (
            <motion.div
              key="receipt"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mx-auto mb-8">
                <Upload className="w-10 h-10 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight mb-4">Upload Payment Receipt</h2>
              <p className="text-gray-500 mb-10">
                Please upload the PDF or Image of your payment confirmation from {selectedCollege?.name}.
              </p>
              
              {!receiptUploaded ? (
                <div className="border-2 border-dashed border-gray-200 rounded-[32px] p-12 mb-8 hover:border-blue-500 transition-all cursor-pointer bg-gray-50 group">
                  <input type="file" className="hidden" id="receipt-upload" onChange={() => setReceiptUploaded(true)} />
                  <label htmlFor="receipt-upload" className="cursor-pointer">
                    <Upload className="w-8 h-8 text-gray-300 mx-auto mb-4 group-hover:text-blue-500 transition-all" />
                    <p className="font-bold text-gray-400 group-hover:text-blue-500">Click to select file</p>
                    <p className="text-xs text-gray-300 mt-2">Max size: 5MB (PDF, JPG, PNG)</p>
                  </label>
                </div>
              ) : (
                <div className="bg-green-50 p-8 rounded-[32px] border border-green-100 mb-8">
                  <FileCheck className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <p className="font-bold text-green-700 text-xl">Receipt Uploaded Successfully!</p>
                  <p className="text-green-600 text-sm mt-2">Our team will verify your payment within 24 hours.</p>
                </div>
              )}

              <button 
                onClick={() => setStep('listing')}
                className="text-sm font-bold text-gray-400 hover:text-black transition-colors"
              >
                Back to College Listing
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewCollege && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewCollege(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-2xl rounded-[40px] overflow-hidden shadow-2xl z-10"
            >
              <button 
                onClick={() => setQuickViewCollege(null)}
                className="absolute top-6 right-6 p-2 bg-white/80 backdrop-blur-md rounded-full hover:bg-gray-100 transition-all z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-64 relative">
                <img src={quickViewCollege.image} className="w-full h-full object-cover" alt="Campus" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-8 left-8 flex items-center gap-4">
                  <img src={quickViewCollege.logo} className="w-16 h-16 rounded-2xl bg-white p-2" alt="Logo" />
                  <div className="text-white">
                    <h2 className="text-3xl font-bold">{quickViewCollege.name}</h2>
                    <p className="flex items-center gap-1 opacity-80"><MapPin className="w-4 h-4" /> {quickViewCollege.location}</p>
                  </div>
                </div>
              </div>

              <div className="p-8 space-y-8">
                <div className="grid grid-cols-3 gap-6">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Establishment</p>
                    <p className="font-bold flex items-center gap-2"><Building className="w-4 h-4 text-blue-500" /> {quickViewCollege.establishmentYear}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tuition Fee</p>
                    <p className="font-bold flex items-center gap-2"><IndianRupee className="w-4 h-4 text-green-500" /> {quickViewCollege.fees}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Rating</p>
                    <p className="font-bold flex items-center gap-2"><Star className="w-4 h-4 text-orange-500 fill-current" /> {quickViewCollege.rating}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold">About Institute</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {quickViewCollege.fullDetails}
                  </p>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => {
                      setQuickViewCollege(null);
                      if (quickViewCollege.isClient) {
                        setSelectedCollege(quickViewCollege);
                        setStep('apply');
                      } else {
                        window.open('https://example.com/apply', '_blank');
                      }
                    }}
                    className="flex-1 py-4 bg-black text-white rounded-2xl font-bold hover:opacity-90 transition-all"
                    style={{ backgroundColor: institute.color }}
                  >
                    Apply Now
                  </button>
                  <a 
                    href={quickViewCollege.brochureUrl}
                    className="flex-1 py-4 border border-gray-200 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-all"
                  >
                    <Download className="w-5 h-5" /> Download Brochure
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}


function FilterGroup({ label, options, value, onChange }: { label: string, options: string[], value: string, onChange: (v: string) => void }) {
  return (
    <div className="space-y-3">
      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">{label}</label>
      <div className="flex flex-col gap-2">
        {options.map(opt => (
          <button
            key={opt}
            onClick={() => onChange(value === opt ? '' : opt)}
            className={cn(
              "px-4 py-2.5 rounded-xl text-xs font-bold border transition-all text-left flex items-center justify-between group",
              value === opt 
                ? "bg-black text-white border-black" 
                : "bg-gray-50 text-gray-500 border-transparent hover:bg-white hover:border-gray-200"
            )}
          >
            {opt}
            {value === opt && <CheckCircle2 className="w-3 h-3 text-white" />}
          </button>
        ))}
      </div>
    </div>
  );
}

function CollegeCard({ 
  college, 
  onAction, 
  accentColor, 
  isShortlisted, 
  onShortlist, 
  onQuickView 
}: { 
  college: College, 
  onAction: () => void, 
  accentColor: string, 
  isShortlisted: boolean,
  onShortlist: () => void,
  onQuickView: () => void,
  key?: React.Key
}) {
  const deadlineDate = new Date(college.deadline);
  const diffDays = Math.ceil((deadlineDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  
  const getUrgencyTag = () => {
    if (diffDays <= 0) return { label: 'Closing Today', color: 'bg-red-50 text-red-600' };
    if (diffDays <= 2) return { label: `in ${diffDays} Days`, color: 'bg-orange-50 text-orange-600' };
    if (diffDays <= 7) return { label: `in ${diffDays} Days`, color: 'bg-blue-50 text-blue-600' };
    return null;
  };

  const urgency = getUrgencyTag();

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="bg-white rounded-[40px] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-black/5 transition-all overflow-hidden flex flex-col md:flex-row group"
    >
      <div className="md:w-80 h-64 md:h-auto relative overflow-hidden">
        <img src={college.image} alt={college.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-6 left-6 bg-white p-3 rounded-2xl shadow-lg">
          <img src={college.logo} alt="logo" className="w-12 h-12 rounded-xl object-cover" />
        </div>
        {urgency && (
          <div className={cn("absolute bottom-6 left-6 px-4 py-2 rounded-full text-[10px] font-bold flex items-center gap-2 shadow-lg backdrop-blur-md", urgency.color)}>
            <div className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            {urgency.label}
          </div>
        )}
      </div>

      <div className="flex-1 p-10 flex flex-col">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-2xl font-bold tracking-tight">{college.name}</h3>
              <span className="text-xs text-gray-300 font-bold uppercase tracking-widest">Est. {college.establishmentYear}</span>
            </div>
            <div className="flex flex-wrap gap-4">
              <span className="flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase tracking-widest">
                <MapPin className="w-3.5 h-3.5" /> {college.city}, {college.state}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={onShortlist}
              className={cn(
                "p-3 rounded-2xl border transition-all",
                isShortlisted ? "bg-orange-50 border-orange-100 text-orange-500" : "bg-gray-50 border-transparent text-gray-400 hover:bg-white hover:border-gray-200"
              )}
            >
              {isShortlisted ? <BookmarkCheck className="w-6 h-6" /> : <Bookmark className="w-6 h-6" />}
            </button>
            <div className="flex items-center gap-1.5 text-sm font-bold text-orange-500 bg-orange-50 px-4 py-2 rounded-2xl">
              <Star className="w-4 h-4 fill-current" /> {college.rating}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Annual Tuition Fee</p>
            <p className="text-base font-bold flex items-center gap-1.5 text-gray-700"><IndianRupee className="w-4 h-4 text-green-500" /> {college.fees}</p>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Entrance Exams</p>
            <p className="text-base font-bold text-gray-700">{college.entranceExams.join(', ')}</p>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Featured Courses</p>
            <p className="text-base font-bold text-gray-700 truncate">{college.courses[0]} & more</p>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-6 pt-8 border-t border-gray-50">
          <div className="flex items-center gap-6">
            <button 
              onClick={onQuickView}
              className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-black transition-colors group/btn"
            >
              <Eye className="w-4 h-4 group-hover/btn:scale-110 transition-transform" /> Quick View
            </button>
            <a 
              href={college.brochureUrl}
              className="flex items-center gap-2 text-xs font-bold text-blue-500 hover:text-blue-600 transition-colors group/btn"
            >
              <Download className="w-4 h-4 group-hover/btn:translate-y-0.5 transition-transform" /> Brochure
            </a>
          </div>
          <div className="flex items-center gap-4">
            {college.isClient && (
              <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full uppercase tracking-widest">
                <div className="w-1 h-1 rounded-full bg-blue-600 animate-pulse" />
                Direct Partner
              </div>
            )}
            <button 
              onClick={onAction}
              className={cn(
                "px-10 py-4 rounded-2xl font-bold text-sm transition-all shadow-lg hover:shadow-xl active:scale-95",
                college.isClient ? "text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              )}
              style={{ backgroundColor: college.isClient ? accentColor : undefined }}
            >
              {college.isClient ? 'Apply Now' : 'Explore Institute'}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
