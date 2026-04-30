import { ChevronDown, LogOut, Menu } from 'lucide-react';
import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import type { DashboardNavItem } from '../data/siteData';
import { useAuth } from '../contexts/AuthContext';

type DashboardShellProps = {
  title: string;
  navItems: DashboardNavItem[];
};

const keralaLogo = 'https://asapkerala.gov.in/wp-content/uploads/2022/04/Government_of_Kerala_Logo.png';
const asapLogo = 'https://asapkerala.gov.in/wp-content/uploads/2021/10/ASAP-logo-28-1.png';

export function DashboardShell({ title, navItems }: DashboardShellProps) {
  const [open, setOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [language, setLanguage] = useState('English');
  const [fontScale, setFontScale] = useState(1);
  const [lightMode, setLightMode] = useState(true);
  const [accentKey, setAccentKey] = useState<'green' | 'blue' | 'white' | 'yellow' | 'orange'>('blue');
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isStudentPortal = user?.role === 'student';
  const accentThemes = {
    green: { primary: '#165C3F', soft: '#E8F5EE' },
    blue: { primary: '#2F47D7', soft: '#E7EBFF' },
    white: { primary: '#CBD5E1', soft: '#F8FAFC' },
    yellow: { primary: '#FACC15', soft: '#FEF9C3' },
    orange: { primary: '#F59E0B', soft: '#FFEDD5' },
  } as const;
  const activeAccent = accentThemes[accentKey];
  const tickerText = isStudentPortal
    ? 'Admissions open for 2026-27 academic year. Apply before 30 June 2026. • Live classes updated daily in LMS Section. • Scholarships and fee support status are now available in Fee & Payment.'
    : 'Admissions open for 2026-27 academic year. • Review pending bulk uploads and modified users. • Publish timetables, assessments, and placement updates from Talent Base Builder Admin.';
  const shellStyle = {
    fontSize: `${fontScale}rem`,
    backgroundColor: lightMode ? '#F8F9FA' : '#0F172A',
    color: lightMode ? '#0F172A' : '#E2E8F0',
  };
  const userInitial = user?.name?.trim().charAt(0).toUpperCase() ?? 'U';

  return (
    <div className="min-h-screen overflow-x-hidden bg-surface text-slate-900" style={shellStyle}>
      <div className="flex min-h-screen">
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-grayBorder p-5 shadow-premium backdrop-blur transition-transform lg:static lg:translate-x-0 ${
            open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
          style={{ backgroundColor: lightMode ? 'rgba(255,255,255,0.95)' : 'rgba(15,23,42,0.96)' }}
        >
          <div className="flex items-center justify-between">
            <div className="min-w-0">
              {isStudentPortal ? (
                <div className="flex items-center gap-3">
                  <img src={asapLogo} alt="ASAP Kerala" className="h-12 w-auto object-contain" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-dark">ASAP Kerala</p>
                    <p className="text-xs text-slate-500">Student learning dashboard</p>
                  </div>
                </div>
              ) : (
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-dark">ASAP Kerala</p>
              )}
              <h1 className="mt-2 text-xl font-bold">{title}</h1>
            </div>
            <button
              type="button"
              className="rounded-lg border border-grayBorder p-2 lg:hidden"
              onClick={() => setOpen(false)}
              aria-label="Close sidebar"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 rounded-lg border border-grayBorder bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
            <p className="mt-1 text-sm text-slate-500">{user?.email}</p>
          </div>

          <nav className="mt-6 space-y-1 overflow-y-auto pr-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const hasChildren = Boolean(item.children?.length);

              if (hasChildren) {
                const isGroupActive = item.children?.some((child) => location.pathname.startsWith(child.path));
                const isExpanded = expandedGroups[item.label] ?? isGroupActive;

                return (
                  <div key={item.label} className="rounded-lg">
                    <button
                      type="button"
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                        isGroupActive ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                      onClick={() =>
                        setExpandedGroups((prev) => ({
                          ...prev,
                          [item.label]: !isExpanded,
                        }))
                      }
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </span>
                      <ChevronDown className={`h-4 w-4 transition ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>

                    {isExpanded ? (
                      <div className="mt-1 space-y-1 border-l border-grayBorder/80 pl-4 ml-4">
                        {item.children?.map((child) => {
                          const ChildIcon = child.icon;
                          return (
                            <NavLink
                              key={child.path}
                              to={child.path}
                              className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                                  isActive
                                    ? 'text-white shadow-md'
                                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                }`
                              }
                              style={({ isActive }) =>
                                isActive
                                  ? { backgroundColor: isStudentPortal ? activeAccent.primary : '#165C3F' }
                                  : undefined
                              }
                              onClick={() => setOpen(false)}
                            >
                              <ChildIcon className="h-4 w-4" />
                              <span>{child.label}</span>
                            </NavLink>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.path ?? item.label}
                  to={item.path!}
                  end={item.path === '/tbb' || item.path === '/student/dashboard' || item.path === '/student/profile'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'text-white shadow-md'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                  style={({ isActive }) =>
                    isActive
                      ? { backgroundColor: isStudentPortal ? activeAccent.primary : '#165C3F' }
                      : undefined
                  }
                  onClick={() => setOpen(false)}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-6">
            <button
              type="button"
              className="btn-primary flex w-full items-center justify-center gap-2"
              onClick={() => {
                logout();
                navigate('/login');
              }}
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </aside>

        <div className="flex min-h-screen min-w-0 flex-1 flex-col lg:pl-0">
          <div
            className="marquee-shell border-b border-white/10 px-3 py-2 text-xs font-semibold text-white sm:px-6 sm:text-sm"
            style={{ backgroundColor: isStudentPortal ? activeAccent.primary : '#11A9C8' }}
          >
            <div className="marquee-track">
              <span className="inline-flex items-center gap-2 px-5 sm:gap-3 sm:px-6">
                <img src={keralaLogo} alt="Government of Kerala" className="h-5 w-5 object-contain sm:h-6 sm:w-6" />
                <img src={asapLogo} alt="ASAP Kerala" className="h-6 w-auto object-contain sm:h-7" />
                <span>{tickerText}</span>
              </span>
              <span className="inline-flex items-center gap-2 px-5 sm:gap-3 sm:px-6">
                <img src={keralaLogo} alt="" className="h-5 w-5 object-contain sm:h-6 sm:w-6" />
                <img src={asapLogo} alt="" className="h-6 w-auto object-contain sm:h-7" />
                <span>{tickerText}</span>
              </span>
            </div>
          </div>
          <header
            className="sticky top-0 z-30 border-b border-grayBorder px-4 py-4 backdrop-blur sm:px-6"
            style={{ backgroundColor: lightMode ? 'rgba(255,255,255,0.9)' : 'rgba(15,23,42,0.92)' }}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  className="rounded-lg border border-grayBorder p-2 lg:hidden"
                  onClick={() => setOpen(true)}
                  aria-label="Open sidebar"
                >
                  <Menu className="h-4 w-4" />
                </button>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-dark">Dashboard</p>
                  <p className="text-sm text-slate-500">Structured into separate module pages with shared data cards.</p>
                </div>
              </div>

              <div className="relative ml-auto">
                <button
                  type="button"
                  className="flex items-center gap-3 rounded-full border border-grayBorder bg-white px-2.5 py-2 shadow-sm"
                  onClick={() => setProfileMenuOpen((prev) => !prev)}
                  aria-label="Open user menu"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                    {userInitial}
                  </div>
                  <div className="hidden text-left sm:block">
                    <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
                    <p className="text-xs text-slate-500">{user?.role === 'admin' ? 'Talent Base Builder Admin' : 'Student Portal User'}</p>
                  </div>
                  <ChevronDown className={`h-4 w-4 text-slate-500 transition ${profileMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {profileMenuOpen ? (
                  <div className="absolute right-0 top-full z-40 mt-2 w-56 rounded-xl border border-grayBorder bg-white p-2 shadow-[0_18px_48px_rgba(15,23,42,0.14)]">
                    <div className="rounded-lg px-3 py-2">
                      <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
                      <p className="text-xs text-slate-500">{user?.email}</p>
                    </div>
                    <button
                      type="button"
                      className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                      onClick={() => {
                        setProfileMenuOpen(false);
                        logout();
                        navigate('/login');
                      }}
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
            {isStudentPortal ? (
              <div
                className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-grayBorder px-3 py-3 sm:px-4"
                style={{ backgroundColor: activeAccent.soft }}
              >
                <button
                  type="button"
                  className="rounded-xl border border-grayBorder bg-white px-4 py-2 font-medium text-slate-800"
                  onClick={() => setLanguage((prev) => (prev === 'English' ? 'Malayalam' : 'English'))}
                >
                  {language}
                </button>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { label: 'A-', scale: 0.95 },
                    { label: 'A', scale: 1 },
                    { label: 'A+', scale: 1.08 },
                  ].map((option) => (
                    <button
                      key={option.label}
                      type="button"
                      className="h-11 min-w-12 rounded-lg border border-grayBorder bg-white px-3 font-bold text-slate-800"
                      onClick={() => setFontScale(option.scale)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {Object.entries(accentThemes).map(([key, value]) => (
                    <button
                      key={key}
                      type="button"
                      className="h-10 w-10 rounded-lg border-2 sm:h-11 sm:w-11"
                      style={{
                        backgroundColor: value.primary,
                        borderColor: accentKey === key ? '#0F172A' : '#CBD5E1',
                      }}
                      onClick={() => setAccentKey(key as keyof typeof accentThemes)}
                      aria-label={`Use ${key} theme`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="flex items-center gap-3 rounded-full bg-slate-300 px-2 py-2 font-semibold text-slate-800"
                  onClick={() => setLightMode((prev) => !prev)}
                >
                  <span
                    className={`h-10 w-10 rounded-full bg-white shadow transition-transform ${lightMode ? '' : 'translate-x-10'}`}
                  />
                  <span className="pr-3">{lightMode ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
              </div>
            ) : null}
          </header>

          <main className="min-w-0 flex-1 px-4 py-6 sm:px-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
