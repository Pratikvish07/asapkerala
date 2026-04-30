import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Clock,
  GraduationCap,
  Landmark,
  MapPin,
  Menu,
  Phone,
  Quote,
  Search,
  Tag,
  Users,
  X,
  Mail,
  ExternalLink,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { NavGroup } from '../data/siteData';
import {
  contactInfo,
  footerCourses,
  newsItems,
  partnerLogos,
  portalStats,
  quickLinks,
  testimonials,
  announcementTicker,
} from '../data/enhancedMockData';
import { loadPublicCourses, loadPublicEvents } from '../data/adminContentStore';

type WebsiteCourse = ReturnType<typeof loadPublicCourses>[number];
type WebsiteEvent = ReturnType<typeof loadPublicEvents>[number];

const keralaLogo =
  'https://asapkerala.gov.in/wp-content/uploads/2022/04/Government_of_Kerala_Logo.png';
const asapLogo =
  'https://asapkerala.gov.in/wp-content/uploads/2021/10/ASAP-logo-28-1.png';

// ─── Announcement Ticker ─────────────────────────────────────────────────────
function AnnouncementBar() {
  const tickerText = announcementTicker.join('   •   ');
  return (
    <div className="relative overflow-hidden bg-[#083d26] py-2 text-white">
      <div className="flex whitespace-nowrap animate-ticker">
        <span className="px-8 text-xs font-medium tracking-wide text-[#a8d5b8]">{tickerText}</span>
        <span className="px-8 text-xs font-medium tracking-wide text-[#a8d5b8]">{tickerText}</span>
      </div>
    </div>
  );
}

// ─── Hero Stat ────────────────────────────────────────────────────────────────
function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex-1 text-center py-5 px-4 bg-white/4">
      <p className="font-serif text-3xl font-black text-white leading-none">{value}</p>
      <p className="mt-1 text-[11px] tracking-[0.06em] text-[#7aaa94]">{label}</p>
    </div>
  );
}

// ─── Course Card ──────────────────────────────────────────────────────────────
function CourseCard({ course }: { course: WebsiteCourse }) {
  const isOpen =
    course.status.includes('Open') || course.status.includes('Priority');
  const isFull = course.status.includes('Full');
  const statusCls = isOpen
    ? 'bg-[#e8f5ee] text-[#0f5c3a]'
    : isFull
      ? 'bg-orange-50 text-orange-700'
      : 'bg-amber-50 text-amber-700';

  return (
    <article className="group bg-white border border-[#e8edf3] rounded-[20px] overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,92,58,0.12)] hover:border-[#c8ddd5]">
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={course.imageUrl}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(8,61,38,0.65)] to-transparent" />
        <span className="absolute top-3 left-3 bg-[#0f5c3a] text-white text-[10.5px] font-semibold tracking-wide px-3 py-1 rounded-full flex items-center gap-1">
          <GraduationCap className="w-3 h-3" />
          {course.sector}
        </span>
      </div>
      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-[15px] font-semibold text-slate-800 leading-snug flex-1">
          {course.title}
        </h3>
        <div className="mt-3 flex gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" /> {course.mode}
          </span>
        </div>
        <p className="mt-3 text-[12.5px] text-slate-400 leading-relaxed line-clamp-3">
          {course.description}
        </p>
      </div>
      {/* Footer */}
      <div className="px-5 py-3.5 border-t border-[#f0f4f8] flex items-center justify-between">
        <span className={`text-[11.5px] font-semibold px-3 py-1 rounded-full ${statusCls}`}>
          {course.status}
        </span>
        <span className="text-[13px] font-bold text-[#0f5c3a]">{course.fee}</span>
      </div>
    </article>
  );
}

// ─── News Card ────────────────────────────────────────────────────────────────
function NewsCard({ news }: { news: (typeof newsItems)[0] }) {
  return (
    <article className="bg-white border border-[#e8edf3] rounded-[20px] p-6 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between mb-3">
        <span className="bg-[#fdf6e8] text-[#c4933f] text-[10.5px] font-bold tracking-wide uppercase px-3 py-1 rounded-full">
          {news.category}
        </span>
        <span className="text-[11px] text-slate-400 font-mono">{news.date}</span>
      </div>
      <h3 className="font-serif text-base font-bold text-slate-800 leading-snug flex-1 mb-3">
        {news.title}
      </h3>
      <p className="text-[13px] text-slate-400 leading-relaxed">{news.excerpt}</p>
      <Link
        to="/info/news"
        className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0f5c3a] group/link"
      >
        Read more{' '}
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
      </Link>
    </article>
  );
}

// ─── Event Card ───────────────────────────────────────────────────────────────
function EventCard({ event }: { event: WebsiteEvent }) {
  const statusCls =
    event.status === 'Registration Open'
      ? 'bg-[#e8f5ee] text-[#0f5c3a]'
      : event.status === 'Limited Seats'
        ? 'bg-orange-50 text-orange-700'
        : 'bg-slate-100 text-slate-500';

  return (
    <article className="group bg-white border border-[#e8edf3] rounded-[20px] overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(15,92,58,0.10)]">
      <div className="relative h-40 overflow-hidden">
        <img
          src={event.imageUrl}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 right-3 bg-[#0f5c3a] text-white text-[11px] font-bold px-3 py-1 rounded-full">
          {event.price}
        </span>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <span className={`self-start text-[11px] font-bold px-3 py-1 rounded-full mb-3 ${statusCls}`}>
          {event.status}
        </span>
        <h3 className="font-serif text-base font-bold text-slate-800 leading-snug flex-1 mb-4">
          {event.title}
        </h3>
        <div className="space-y-2 text-[12.5px] text-slate-400">
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-[#0f5c3a] shrink-0" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#0f5c3a] shrink-0" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#0f5c3a] shrink-0" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Tag className="w-3.5 h-3.5 text-[#0f5c3a] shrink-0" />
            <span>{event.type}</span>
          </div>
        </div>
        <Link
          to="/info/events"
          className="mt-5 w-full flex items-center justify-center gap-2 py-2.5 bg-[#0f5c3a] hover:bg-[#083d26] text-white text-[13px] font-semibold rounded-[9px] transition-colors"
        >
          Register Now <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}

// ─── Testimonial Card ─────────────────────────────────────────────────────────
function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <div className="bg-white/5 border border-white/8 rounded-[20px] p-6 flex flex-col transition-all duration-300 hover:bg-white/8 hover:border-white/15 hover:-translate-y-0.5">
      <div className="w-8 h-8 bg-[#c4933f] rounded-lg flex items-center justify-center mb-5 shrink-0">
        <Quote className="w-4 h-4 text-white fill-white" />
      </div>
      <p className="text-[13.5px] leading-7 text-[#c8d8e8] italic flex-1">
        &ldquo;{t.quote}&rdquo;
      </p>
      <div className="mt-6 pt-5 border-t border-white/8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#0f5c3a] flex items-center justify-center text-[12.5px] font-bold text-white shrink-0">
          {t.avatar}
        </div>
        <div>
          <p className="text-[13.5px] font-semibold text-white">{t.name}</p>
          <p className="text-[11.5px] text-[#7aaa94] mt-0.5">
            {t.role}, {t.company}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Main Home Component ──────────────────────────────────────────────────────
export function Home({ navGroups }: { navGroups: NavGroup[] }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const [liveCount, setLiveCount] = useState(127);
  const [websiteCourses, setWebsiteCourses] = useState<WebsiteCourse[]>(loadPublicCourses);
  const [websiteEvents, setWebsiteEvents] = useState<WebsiteEvent[]>(loadPublicEvents);

  const publicStats = portalStats.public.map((stat) =>
    stat.label === 'Active courses'
      ? { ...stat, value: String(websiteCourses.length) }
      : stat,
  );

  useEffect(() => {
    const sync = () => {
      setWebsiteCourses(loadPublicCourses());
      setWebsiteEvents(loadPublicEvents());
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  // Animate live registration counter
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        setLiveCount((c) => c + Math.floor(Math.random() * 3) + 1);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-800">

      {/* ── Announcement Bar ── */}
      <AnnouncementBar />

      {/* ── Header ── */}
      <header className="sticky top-0 z-40 border-b border-[#e2e8f0] bg-white/97 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-8">
          {/* Logos */}
          <div className="flex items-center gap-3">
            <img src={keralaLogo} alt="Government of Kerala" className="h-12 w-12 object-contain" />
            <div className="w-px h-8 bg-slate-200" />
            <img src={asapLogo} alt="ASAP Kerala" className="h-14 w-auto object-contain" />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 xl:flex">
            {navGroups.map((group) => (
              <div key={group.title} className="group relative">
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13.5px] font-medium text-slate-600 transition hover:bg-[#f0f4f8] hover:text-[#0f5c3a]"
                >
                  {group.title}
                  <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />
                </button>
                <div className="pointer-events-none absolute left-0 top-full mt-2 w-80 rounded-xl border border-[#e8edf3] bg-white p-3 opacity-0 shadow-[0_24px_60px_rgba(15,23,42,0.12)] transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
                  {group.items.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/info/${item.slug}`}
                      className="block rounded-lg px-3 py-3 transition hover:bg-[#f0faf5]"
                    >
                      <p className="text-[13.5px] font-semibold text-slate-800">{item.label}</p>
                      <p className="mt-0.5 text-xs leading-5 text-slate-400">{item.summary}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          {/* CTAs */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="hidden rounded-lg border border-[#e2e8f0] p-2 text-slate-400 transition hover:bg-slate-50 lg:inline-flex"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </button>
            <Link
              to="/login"
              className="hidden rounded-lg border border-[#e2e8f0] px-4 py-2 text-[13px] font-medium text-slate-600 transition hover:bg-slate-50 sm:inline-flex"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f5c3a] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#083d26] hover:-translate-y-px"
            >
              Register Free <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              className="rounded-lg border border-[#e2e8f0] p-2 xl:hidden"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu ── */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 xl:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="absolute right-0 top-0 h-full w-80 overflow-y-auto bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm font-bold text-slate-800">Menu</p>
              <button type="button" onClick={() => setMobileMenuOpen(false)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-1">
              {navGroups.map((group) => (
                <div key={group.title}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-[13.5px] font-semibold text-slate-700 hover:bg-slate-50"
                    onClick={() =>
                      setMobileDropdown(mobileDropdown === group.title ? null : group.title)
                    }
                  >
                    {group.title}
                    <ChevronDown
                      className={`h-4 w-4 transition ${mobileDropdown === group.title ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {mobileDropdown === group.title && (
                    <div className="mt-1 ml-3 pl-3 border-l-2 border-[#c8ddd5] space-y-0.5">
                      {group.items.map((item) => (
                        <Link
                          key={item.slug}
                          to={`/info/${item.slug}`}
                          className="block rounded-lg px-3 py-2 text-[13px] text-slate-500 hover:bg-[#f0faf5] hover:text-[#0f5c3a]"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="flex flex-col gap-2 pt-5 mt-4 border-t border-[#e8edf3]">
                <Link
                  to="/login"
                  className="rounded-lg border border-[#e2e8f0] px-4 py-2.5 text-center text-[13.5px] font-medium text-slate-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-[#0f5c3a] px-4 py-2.5 text-[13.5px] font-semibold text-white"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Register Free <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <main>
        {/* ══════════════════════════════════════════════
            HERO
        ══════════════════════════════════════════════ */}
        <section className="relative overflow-hidden bg-[#083d26] min-h-[90vh] flex flex-col justify-center">
          {/* Dot pattern */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
          {/* Gold glow */}
          <div className="absolute right-[-10%] top-[-20%] w-[700px] h-[700px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(196,147,63,0.18) 0%, transparent 65%)' }} />
          {/* Gold accent bottom line */}
          <div className="absolute left-0 bottom-0 w-2/3 h-1 bg-gradient-to-r from-[#c4933f] to-transparent" />

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
            {/* Left */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-[11.5px] font-semibold tracking-[0.09em] uppercase text-[#a8d5b8] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c4933f] animate-pulse" />
                Government of Kerala — Department of Higher Education
              </div>

              <h1 className="font-serif text-[clamp(2.6rem,5vw,4.2rem)] font-black leading-[1.08] text-white tracking-[-0.02em]">
                Empowering Kerala&apos;s Youth Through{' '}
                <em className="text-[#e8b060] not-italic">World-Class Skills</em>
              </h1>

              <p className="mt-6 text-lg leading-8 text-[#93b5a6] max-w-[520px] font-light">
                The Additional Skill Acquisition Programme (ASAP) delivers government-backed skilling,
                industry-connected placements, and digital career services through 16 Community Skill Parks
                across Kerala.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-[#c4933f] hover:bg-[#b5832d] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(196,147,63,0.35)]"
                >
                  Start Your Journey <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/info/all-courses"
                  className="inline-flex items-center gap-2 rounded-[10px] border-[1.5px] border-white/20 hover:border-white/40 hover:bg-white/8 px-7 py-3.5 text-sm font-medium text-white transition-all"
                >
                  Explore 156+ Courses
                </Link>
              </div>

              {/* Hero stat strip */}
              <div className="mt-10 flex rounded-[14px] overflow-hidden border border-white/8 divide-x divide-white/8">
                <HeroStat value="16" label="Community Skill Parks" />
                <HeroStat value={String(websiteCourses.length || '156+')} label="Active Courses" />
                <HeroStat value="19" label="Industry Sectors" />
              </div>
            </div>

            {/* Right — Portal Card */}
            <div className="hidden lg:block">
              <div className="rounded-[20px] border border-white/12 bg-white/8 p-7 backdrop-blur-sm">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-11 h-11 rounded-[10px] bg-[#c4933f] flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[15px] font-semibold text-white">ASAP Connect Portal</p>
                    <p className="text-[12px] text-[#7aaa94] mt-0.5">Student + TBB Ecosystem</p>
                  </div>
                </div>

                {/* Features grid */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {['Student approvals', 'Course creation', 'Coin redemption', 'AI chatbot', 'Placement tracker', 'Live certificates'].map((f) => (
                    <div key={f} className="flex items-center gap-2 rounded-lg bg-white/7 border border-white/8 px-3 py-2.5 text-[12.5px] text-[#c8ddd5]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c4933f] shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>

                {/* Live counter */}
                <div className="rounded-[10px] bg-white/6 border border-white/8 p-5 text-center mb-4">
                  <p className="text-[11px] text-[#7aaa94] tracking-wide mb-1">Live registrations today</p>
                  <p className="font-serif text-4xl font-bold text-[#e8b060]">{liveCount}</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    className="flex items-center justify-center py-2.5 rounded-[8px] bg-[#c4933f] hover:bg-[#b5832d] text-white text-[12.5px] font-semibold transition-colors"
                  >
                    Login to Portal
                  </Link>
                  <Link
                    to="/info/about-us"
                    className="flex items-center justify-center py-2.5 rounded-[8px] bg-white/8 border border-white/12 hover:bg-white/14 text-[#c8ddd5] text-[12.5px] font-medium transition-colors"
                  >
                    Learn more
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            ABOUT STRIP
        ══════════════════════════════════════════════ */}
        <section className="bg-[#0f5c3a] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-snug">
                Building Kerala&apos;s Future Workforce
              </h2>
              <p className="mt-3 text-[13.5px] leading-7 text-[#a8d5b8] max-w-[620px]">
                ASAP Kerala operates under the Department of Higher Education, providing demand-driven
                skill training aligned with NSQF and NCVET standards — connecting youth to opportunity.
              </p>
            </div>
            <Link
              to="/info/about-us"
              className="shrink-0 inline-flex items-center gap-2 rounded-[9px] bg-white hover:bg-[#f0faf5] px-6 py-3 text-[13.5px] font-semibold text-[#0f5c3a] transition-all hover:-translate-y-px"
            >
              Learn about ASAP <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            STATS ROW
        ══════════════════════════════════════════════ */}
        <section className="bg-white border-b border-[#e8edf3]">
          <div className="mx-auto max-w-7xl px-4 sm:px-8 py-14">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {publicStats.map((stat) => (
                <div key={stat.label} className="group text-center">
                  <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-[#e8f5ee] transition-all duration-300 group-hover:bg-[#d0ece0] group-hover:scale-105">
                    <span className="font-serif text-2xl font-bold text-[#0f5c3a]">{stat.value}</span>
                  </div>
                  <p className="mt-3 text-[13px] font-medium text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            FEATURED COURSES
        ══════════════════════════════════════════════ */}
        <section className="py-20 bg-[#faf9f6]">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#c4933f] mb-2">
                  Skill Development
                </p>
                <h2 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] font-bold text-slate-800 tracking-[-0.02em] leading-tight">
                  Featured Courses
                </h2>
                <p className="mt-2 text-[13.5px] text-slate-400 leading-relaxed max-w-[480px]">
                  NCVET-aligned, industry-validated programmes designed for employability across IT,
                  Healthcare, BFSI, and Media sectors.
                </p>
              </div>
              <Link
                to="/info/all-courses"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f5c3a] shrink-0 hover:underline underline-offset-4"
              >
                View all {websiteCourses.length || 156} courses <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {websiteCourses.slice(0, 4).map((course) => (
                <CourseCard key={course.title} course={course} />
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            NEWS & ANNOUNCEMENTS
        ══════════════════════════════════════════════ */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#c4933f] mb-2">
                  Latest Updates
                </p>
                <h2 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] font-bold text-slate-800 tracking-[-0.02em]">
                  News & Announcements
                </h2>
              </div>
              <Link
                to="/info/news"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f5c3a] shrink-0 hover:underline underline-offset-4"
              >
                All news <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {newsItems.map((news) => (
                <NewsCard key={news.id} news={news} />
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            UPCOMING EVENTS
        ══════════════════════════════════════════════ */}
        <section className="py-20 bg-[#faf9f6]">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#c4933f] mb-2">
                  Calendar
                </p>
                <h2 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] font-bold text-slate-800 tracking-[-0.02em]">
                  Upcoming Events
                </h2>
                <p className="mt-2 text-[13.5px] text-slate-400 leading-relaxed max-w-[480px]">
                  Career fairs, workshops, skill competitions, and industry connect sessions across Kerala.
                </p>
              </div>
              <Link
                to="/info/events"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f5c3a] shrink-0 hover:underline underline-offset-4"
              >
                Full calendar <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {websiteEvents.slice(0, 4).map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            TESTIMONIALS
        ══════════════════════════════════════════════ */}
        <section className="bg-[#1a2332] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="text-center mb-12">
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#c4933f] mb-2">
                Success Stories
              </p>
              <h2 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] font-bold text-white tracking-[-0.02em]">
                Voices from Our Community
              </h2>
              <p className="mt-3 text-[13.5px] text-[#7aaa94] leading-relaxed max-w-[520px] mx-auto">
                Hear from students, trainers, and employers who have experienced the ASAP Kerala
                ecosystem firsthand.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {testimonials.map((t) => (
                <TestimonialCard key={t.id} t={t} />
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            PARTNERS
        ══════════════════════════════════════════════ */}
        <section className="bg-white border-t border-[#e8edf3] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 mb-8">
              Our Partners & Associations
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {partnerLogos.map((partner) => (
                <div
                  key={partner.name}
                  className="flex items-center gap-2 rounded-full border border-[#e2e8f0] hover:border-[#0f5c3a] hover:bg-[#e8f5ee] bg-[#faf9f6] px-5 py-2.5 text-[13px] font-medium text-slate-600 hover:text-[#0f5c3a] transition-all duration-200 cursor-default"
                >
                  <Landmark className="h-3.5 w-3.5 text-[#c4933f] shrink-0" />
                  {partner.name}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ══════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════ */}
      <footer className="bg-[#1a2332] text-[#8899aa] pt-14 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={keralaLogo} alt="" className="h-10 w-10 object-contain opacity-65" />
                <img src={asapLogo} alt="ASAP Kerala" className="h-12 w-auto object-contain opacity-65" />
              </div>
              <p className="text-[13px] leading-7 text-[#6a7e92]">
                Additional Skill Acquisition Programme Kerala — empowering youth with industry-relevant
                skills for employability and entrepreneurship.
              </p>
              <a
                href="https://asapkerala.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 mt-4 text-[12px] text-[#7aaa94] hover:text-[#a8d5b8] transition-colors"
              >
                Official Website <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-[12.5px] font-bold text-white tracking-wide mb-4">Quick Links</h3>
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.slug}>
                    <Link
                      to={`/info/${link.slug}`}
                      className="text-[13px] text-[#6a7e92] hover:text-[#a8d5b8] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Courses */}
            <div>
              <h3 className="text-[12.5px] font-bold text-white tracking-wide mb-4">Popular Courses</h3>
              <ul className="space-y-2.5">
                {footerCourses.map((course) => (
                  <li key={course.label}>
                    <Link
                      to={`/info/${course.slug}`}
                      className="text-[13px] text-[#6a7e92] hover:text-[#a8d5b8] transition-colors"
                    >
                      {course.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-[12.5px] font-bold text-white tracking-wide mb-4">Contact Us</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-2 text-[12.5px] text-[#6a7e92] leading-6">
                  <MapPin className="w-3.5 h-3.5 text-[#c4933f] mt-0.5 shrink-0" />
                  <span className="whitespace-pre-line">{contactInfo.address}</span>
                </div>
                <div className="flex items-center gap-2 text-[12.5px] text-[#6a7e92]">
                  <Phone className="w-3.5 h-3.5 text-[#c4933f] shrink-0" />
                  <span>{contactInfo.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-[12.5px]">
                  <Mail className="w-3.5 h-3.5 text-[#c4933f] shrink-0" />
                  <a href={`mailto:${contactInfo.email}`} className="text-[#6a7e92] hover:text-[#a8d5b8] transition-colors">
                    {contactInfo.email}
                  </a>
                </div>
                <p className="text-[11.5px] text-[#3d5268]">{contactInfo.hours}</p>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-6 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#4a5e72]">
            <p>Additional Skill Acquisition Programme Kerala, Government of Kerala. All rights reserved.</p>
            <div className="flex flex-wrap gap-5">
              <Link to="/info/refund-policy" className="hover:text-[#a8d5b8] transition-colors">
                Refund Policy
              </Link>
              <Link to="/info/grievances-feedback" className="hover:text-[#a8d5b8] transition-colors">
                Grievances
              </Link>
              <Link to="/info/rti-act" className="hover:text-[#a8d5b8] transition-colors">
                RTI
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}