import React, { useState } from 'react';
import { 
  AlertCircle, 
  Lock, 
  Mail, 
  ShieldCheck, 
  User, 
  ArrowRight, 
  Building2, 
  GraduationCap,
  ChevronLeft
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// Assets
const keralaLogo = 'https://asapkerala.gov.in/wp-content/uploads/2022/04/Government_of_Kerala_Logo.png';
const asapLogo = 'https://asapkerala.gov.in/wp-content/uploads/2021/10/ASAP-logo-28-1.png';

const DEMO_CREDENTIALS = {
  admin: {
    email: 'admin@asapkerala.gov.in',
    password: 'admin123',
    role: 'admin' as const,
  },
  student: {
    email: 'athira@student.asap',
    password: 'student123',
    role: 'student' as const,
  },
};

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'student' | 'admin'>('student');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const applyDemoCredentials = (type: keyof typeof DEMO_CREDENTIALS) => {
    const demo = DEMO_CREDENTIALS[type];
    setRole(demo.role);
    setEmail(demo.email);
    setPassword(demo.password);
    setError('');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    
    // Simulate a slight network delay for professional feel
    setTimeout(() => {
      const result = login(email, password, role);
      if (!result.ok) {
        setError(result.message);
        setIsLoading(false);
        return;
      }
      setError('');
      navigate(role === 'admin' ? '/tbb' : '/student/dashboard');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFB] font-['Inter',_sans-serif] flex items-center justify-center p-4 md:p-8">
      {/* Main Container */}
      <div className="mx-auto grid max-w-6xl w-full gap-0 overflow-hidden rounded-[2rem] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.05)] lg:grid-cols-[42%_58%] border border-slate-100">
        
        {/* Left Side: Institutional Branding & Info */}
        <div className="relative hidden lg:flex flex-col justify-between bg-[#00B4D8] p-12 text-white overflow-hidden">
          {/* Decorative Pattern Background */}
          <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 bg-white/10 p-3 rounded-2xl backdrop-blur-md border border-white/20 w-fit">
              <img src={keralaLogo} alt="Govt of Kerala" className="h-10 w-10 object-contain" />
              <div className="h-8 w-px bg-white/20" />
              <img src={asapLogo} alt="ASAP" className="h-10 w-auto brightness-0 invert" />
            </div>
            
            <div className="mt-16 space-y-6">
              <h1 className="text-4xl xl:text-5xl font-black leading-[1.1] tracking-tight">
                Unified Digital <br />
                <span className="text-white/70">Skill Gateway</span>
              </h1>
              <p className="text-white/80 leading-relaxed text-lg max-w-sm">
                Kerala’s future-forward ecosystem for integrated learning, upskilling, and global career pathways.
              </p>
            </div>
          </div>

          {/* Demo Credential Section (Reviewer Helper) */}
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-1 w-8 bg-[#FF6900] rounded-full" />
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">Reviewer Quick-Access</p>
            </div>
            <div className="grid gap-3">
              <button 
                onClick={() => applyDemoCredentials('admin')}
                className="flex items-center justify-between p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all group backdrop-blur-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <ShieldCheck className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold">Admin Portal</p>
                    <p className="text-[10px] text-white/50">Full Infrastructure Management</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
              </button>

              <button 
                onClick={() => applyDemoCredentials('student')}
                className="flex items-center justify-between p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all group backdrop-blur-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <GraduationCap className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold">Student Dashboard</p>
                    <p className="text-[10px] text-white/50">LMS & Performance Analytics</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Authentication Form */}
        <div className="p-8 md:p-16 lg:p-20 flex flex-col justify-center relative">
          {/* Top Navigation */}
          <div className="absolute top-8 right-8 lg:top-12 lg:right-12">
            <Link to="/" className="group flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-[#00B4D8] transition-colors">
              <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Return to Website
            </Link>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Institutional Login</h2>
            <p className="text-slate-500 mt-3 text-sm leading-relaxed">
              Enter your registered credentials to access your personalized dashboard and learning materials.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Professional Role Segmented Control */}
            <div className="p-1.5 bg-slate-100 rounded-2xl flex items-center">
              <button
                type="button"
                onClick={() => setRole('student')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                  role === 'student' 
                  ? 'bg-white text-[#00B4D8] shadow-[0_4px_12px_rgba(0,0,0,0.05)]' 
                  : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <User size={16} /> Student Access
              </button>
              <button
                type="button"
                onClick={() => setRole('admin')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                  role === 'admin' 
                  ? 'bg-white text-[#00B4D8] shadow-[0_4px_12px_rgba(0,0,0,0.05)]' 
                  : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Building2 size={16} /> TBB Administrator
              </button>
            </div>

            <div className="space-y-4">
              {/* Email Input */}
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#00B4D8] transition-colors">
                    <Mail size={20} />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-4 ring-[#00B4D8]/10 focus:border-[#00B4D8] focus:bg-white transition-all text-slate-900 placeholder:text-slate-300"
                    placeholder="e.g. name@asapkerala.gov.in"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Security Password</label>
                  <a href="#" className="text-[11px] font-bold text-[#00B4D8] hover:underline">Forgot?</a>
                </div>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#00B4D8] transition-colors">
                    <Lock size={20} />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-4 ring-[#00B4D8]/10 focus:border-[#00B4D8] focus:bg-white transition-all text-slate-900 placeholder:text-slate-300"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-sm animate-in fade-in slide-in-from-top-2 duration-300">
                <AlertCircle size={18} className="shrink-0" />
                <p className="font-semibold">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button 
              type="submit"
              disabled={isLoading}
              className="group w-full py-4 bg-[#FF6900] hover:bg-[#E65F00] disabled:bg-slate-300 text-white rounded-2xl font-bold text-lg shadow-[0_12px_24px_rgba(255,105,0,0.2)] transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 overflow-hidden relative"
            >
              {isLoading ? (
                <div className="h-6 w-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In to Portal</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Footer Branding/Links */}
          <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <p className="text-sm text-slate-500">
                New to the platform?
              </p>
              <Link to="/register" className="text-[#00B4D8] font-bold text-sm hover:underline flex items-center gap-1 justify-center sm:justify-start mt-1">
                Begin Student Registration <ArrowRight size={14} />
              </Link>
            </div>
            <div className="flex items-center gap-3 grayscale opacity-40">
              <img src={keralaLogo} alt="Govt Logo" className="h-8 w-auto" />
              <img src={asapLogo} alt="ASAP Logo" className="h-6 w-auto" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer Legal */}
      <div className="fixed bottom-6 text-center w-full pointer-events-none">
        <p className="text-[10px] text-slate-400 font-medium uppercase tracking-[0.3em]">
          Official Portal &copy; {new Date().getFullYear()} ASAP Kerala | Government of Kerala
        </p>
      </div>
    </div>
  );
}