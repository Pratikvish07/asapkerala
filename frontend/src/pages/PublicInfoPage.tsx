import { 
  ArrowUpRight, 
  ChevronLeft, 
  Target, 
  Eye, 
  Award, 
  BookOpen, 
  Building2, 
  Users 
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { loadPublicCourses, loadPublicEvents } from '../data/adminContentStore';
import { getLastRegisteredEmail, useAuth } from '../contexts/AuthContext';

type PageLookup = Record<
  string,
  {
    label: string;
    summary: string;
    officialUrl: string;
    group: string;
  }
>;

export function PublicInfoPage({ pageLookup }: { pageLookup: PageLookup }) {
  const { slug = '' } = useParams();
  const location = useLocation();
  const page = pageLookup[slug];
  const websiteCourses = loadPublicCourses();
  const websiteEvents = loadPublicEvents();
  const { purchaseCourseForRegisteredStudent } = useAuth();
  
  const searchParams = new URLSearchParams(location.search);
  const selectedCourse = searchParams.get('course') ?? '';
  const initialEmail = searchParams.get('email') ?? getLastRegisteredEmail();
  
  const [purchaseEmail, setPurchaseEmail] = useState(initialEmail);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const orderedCourses = useMemo(() => {
    if (!selectedCourse) return websiteCourses;
    return [...websiteCourses].sort((a, b) => {
      if (a.title === selectedCourse) return -1;
      if (b.title === selectedCourse) return 1;
      return 0;
    });
  }, [selectedCourse, websiteCourses]);

  const handlePurchase = (course: (typeof websiteCourses)[number]) => {
    const result = purchaseCourseForRegisteredStudent({
      email: purchaseEmail,
      courseId: course.id,
      courseTitle: course.title,
      sector: course.sector,
      mode: course.mode,
      duration: course.duration,
      fee: course.fee,
      mentor: course.mentor,
    });

    if (!result.ok) {
      setError(result.message);
      setMessage('');
      return;
    }
    setMessage(result.message);
    setError('');
  };

  if (!page) {
    return (
      <div className="min-h-screen bg-[#F8FAFB] px-4 py-12 flex items-center justify-center">
        <div className="max-w-md w-full card-premium p-8 text-center">
          <h1 className="text-2xl font-bold text-slate-900">Page not found</h1>
          <p className="mt-2 text-slate-600">The section you are looking for doesn't exist.</p>
          <Link to="/" className="mt-6 inline-flex btn-primary">
            Return to Portal
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFB] pb-20">
      {/* Header Banner */}
      <div className="bg-[#00B4D8] py-12 px-4">
        <div className="mx-auto max-w-5xl">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Public Portal
          </Link>
          <div className="mt-8">
            <span className="inline-block px-3 py-1 rounded-md bg-white/20 text-white text-xs font-bold uppercase tracking-widest">
              {page.group}
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold text-white tracking-tight">
              {page.label}
            </h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 -mt-8">
        <div className="card-premium p-8 md:p-10">
          <p className="text-lg leading-relaxed text-slate-600 border-l-4 border-[#FF6900] pl-6 italic">
            {page.summary}
          </p>

          {/* About Us Specific Content Section */}
          {slug === 'about-us' && (
            <div className="mt-12 space-y-12">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="h-12 w-12 rounded-xl bg-[#00B4D8]/10 flex items-center justify-center mb-4">
                    <Target className="h-6 w-6 text-[#00B4D8]" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Our Mission</h3>
                  <p className="mt-3 text-slate-600 leading-relaxed">
                    To empower the youth of Kerala by providing industry-relevant skill training, 
                    enhancing employability, and creating a future-ready workforce for the global market.
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="h-12 w-12 rounded-xl bg-[#FF6900]/10 flex items-center justify-center mb-4">
                    <Eye className="h-6 w-6 text-[#FF6900]" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
                  <p className="mt-3 text-slate-600 leading-relaxed">
                    To be the global benchmark in skill development, bridging the gap between 
                    academia and industry through innovative pedagogical practices.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                  <Building2 className="h-6 w-6 text-[#00B4D8]" />
                  Core Infrastructure
                </h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { label: 'Skill Parks', desc: '16 International Standard Hubs', icon: Building2 },
                    { label: 'CSPs', desc: 'Community Skill Parks', icon: Users },
                    { label: 'Excellence Centers', desc: 'Industry 4.0 Ready Labs', icon: Award }
                  ].map((item, i) => (
                    <div key={i} className="p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                      <item.icon className="h-5 w-5 text-[#00B4D8] mb-2" />
                      <p className="font-bold text-slate-900">{item.label}</p>
                      <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Reference Links */}
          <div className="mt-12 pt-8 border-t border-slate-100 grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <h4 className="font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#00B4D8]" />
                Institutional Architecture
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                ASAP Kerala maintains a clear hierarchy of accessible information pathways 
                for students, ensuring direct routes to skill registration and dashboard access.
              </p>
            </div>
            <div className="flex items-center md:justify-end">
              <a
                href={page.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-[#00B4D8] text-[#00B4D8] font-bold hover:bg-[#00B4D8] hover:text-white transition-all group"
              >
                Visit Official Website
                <ArrowUpRight className="h-4 w-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Courses Section */}
          {slug === 'all-courses' && (
            <div className="mt-16">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <h2 className="text-3xl font-bold text-slate-900">Global Skill Catalog</h2>
                <div className="h-1 w-24 bg-[#FF6900] rounded-full"></div>
              </div>

              {/* Student Workflow Callout */}
              <div className="bg-slate-900 rounded-2xl p-6 md:p-8 text-white mb-10 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#00B4D8] opacity-10 rounded-full -mr-20 -mt-20"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF6900] text-[10px] font-bold">1</span>
                    <h3 className="text-lg font-bold text-[#00B4D8]">Student Enrollment Workflow</h3>
                  </div>
                  <p className="text-slate-300 text-sm max-w-2xl mb-6">
                    New students must register an account first. Once registered, use your email to 
                    purchase courses. Your credentials will then grant access to the Learning Management System.
                  </p>
                  
                  <div className="flex flex-col lg:flex-row gap-4">
                    <input
                      className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                      type="email"
                      placeholder="Enter registered email"
                      value={purchaseEmail}
                      onChange={(e) => setPurchaseEmail(e.target.value)}
                    />
                    <div className="flex gap-2">
                      <Link to="/register" className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 font-semibold transition-colors">
                        Register
                      </Link>
                      <Link to="/login" className="px-6 py-3 rounded-lg bg-white text-slate-900 hover:bg-slate-100 font-semibold transition-colors">
                        Login
                      </Link>
                    </div>
                  </div>
                  
                  {selectedCourse && (
                    <div className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#FF6900] bg-[#FF6900]/10 px-3 py-1 rounded-full">
                      Selected: {selectedCourse}
                    </div>
                  )}
                  {error && <p className="mt-4 text-sm text-red-400 bg-red-400/10 p-3 rounded-lg">{error}</p>}
                  {message && <p className="mt-4 text-sm text-emerald-400 bg-emerald-400/10 p-3 rounded-lg">{message}</p>}
                </div>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                {orderedCourses.map((course) => (
                  <article key={course.id} className="card-premium flex flex-col h-full group">
                    <div className="relative h-56 overflow-hidden rounded-t-xl">
                      <img 
                        src={course.imageUrl} 
                        alt={course.title} 
                        className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="bg-[#00B4D8] text-white px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
                          {course.sector}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-3 text-xs font-bold text-slate-500 mb-3">
                        <span className="flex items-center gap-1 uppercase tracking-tighter">
                           {course.mode}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                        <span className="text-[#FF6900]">{course.status}</span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#00B4D8] transition-colors">
                        {course.title}
                      </h3>
                      <p className="mt-3 text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {course.description}
                      </p>
                      
                      <div className="mt-auto pt-6 grid grid-cols-3 border-t border-slate-50 gap-2">
                        <div>
                          <p className="text-[10px] uppercase font-bold text-slate-400">Duration</p>
                          <p className="text-sm font-semibold text-slate-700">{course.duration}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase font-bold text-slate-400">Fee</p>
                          <p className="text-sm font-bold text-[#00B4D8]">{course.fee}</p>
                        </div>
                        <button
                          onClick={() => handlePurchase(course)}
                          className="btn-primary py-2 text-xs"
                        >
                          Enroll
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Events Section */}
          {slug === 'events' && (
            <div className="mt-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Event Calendar</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {websiteEvents.map((event) => (
                  <article key={event.id} className="card-premium flex gap-4 p-4 items-start">
                    <div className="h-24 w-24 flex-shrink-0 rounded-xl overflow-hidden">
                      <img src={event.imageUrl} className="h-full w-full object-cover" alt="" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-[#FF6900] uppercase">{event.type}</span>
                        <span className="text-xs font-semibold text-slate-400">{event.date}</span>
                      </div>
                      <h3 className="font-bold text-slate-900 truncate mt-1">{event.title}</h3>
                      <p className="text-xs text-slate-500 mt-2 line-clamp-1">{event.location}</p>
                      <button className="mt-3 text-xs font-bold text-[#00B4D8] hover:underline">
                        View Details →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}