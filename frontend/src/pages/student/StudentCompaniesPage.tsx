import { ArrowRight, Building2, Send } from 'lucide-react';
import { PageHeader, SurfaceSection, StatCard } from '../../components/ui';
import { studentDashboardKpis } from '../../data/mockData';
import { enrolledCourses } from '../../data/enhancedMockData';

export function StudentCompaniesPage() {
const companies = [
    {
      name: 'Infosphere Technologies',
      role: 'Frontend Trainee',
      location: 'Kochi / Remote',
      salary: '₹3.5-5 LPA',
      openings: 12,
      requirements: 'React, Tailwind, Recharts',
      status: 'Open',
      logo: 'https://placehold.co/80x40/165C3F/FFFFFF?text=InfoSphere',
    },
    {
      name: 'FinAxis Solutions',
      role: 'Data Operations Associate',
      location: 'Thiruvananthapuram',
      salary: '₹4-6 LPA',
      openings: 8,
      requirements: 'Excel, SQL, Tableau',
      status: 'Open',
      logo: 'https://placehold.co/80x40/E65100/FFFFFF?text=FinAxis',
    },
    {
      name: 'LifeCare Hospitals',
      role: 'Medical Coding Associate',
      location: 'Ernakulam',
      salary: '₹3.2-4.5 LPA',
      openings: 15,
      requirements: 'Medical terminology, ICD-10, CPC',
      status: 'Interviewing',
      logo: 'https://placehold.co/80x40/C8A456/FFFFFF?text=LifeCare',
    },
    {
      name: 'CodeHarbor',
      role: 'Full Stack Developer',
      location: 'Remote',
      salary: '₹5-7 LPA',
      openings: 6,
      requirements: 'MERN Stack, Node.js, MongoDB',
      status: 'Open',
      logo: 'https://placehold.co/80x40/3D9E6F/FFFFFF?text=CodeHarbor',
    },
    {
      name: 'TechMinds Solutions',
      role: 'Software Engineer',
      location: 'Kochi',
      salary: '₹4.5-6.5 LPA',
      openings: 10,
      requirements: 'JavaScript, Python, AWS',
      status: 'Open',
      logo: 'https://placehold.co/80x40/6366F1/FFFFFF?text=TechMinds',
    },
    {
      name: 'MediCore Healthcare',
      role: 'Healthcare Data Analyst',
      location: 'Thiruvananthapuram',
      salary: '₹3.8-5.2 LPA',
      openings: 20,
      requirements: 'SQL, Python, Healthcare domain',
      status: 'Interviewing',
      logo: 'https://placehold.co/80x40/10B981/FFFFFF?text=MediCore',
    },
    {
      name: 'DataNest Analytics',
      role: 'Junior Data Scientist',
      location: 'Remote',
      salary: '₹6-8 LPA',
      openings: 5,
      requirements: 'Machine Learning, Pandas, Visualization',
      status: 'Open',
      logo: 'https://placehold.co/80x40/FBBF24/FFFFFF?text=DataNest',
    },
    {
      name: 'Zest Digital Agency',
      role: 'Digital Marketing Executive',
      location: 'Ernakulam',
      salary: '₹3-4.5 LPA',
      openings: 8,
      requirements: 'SEO, Google Ads, Content Strategy',
      status: 'Closed',
      logo: 'https://placehold.co/80x40/EC4899/FFFFFF?text=ZestDigital',
    },
    {
      name: 'KeralaFin Tech',
      role: 'FinTech Developer',
      location: 'Kochi',
      salary: '₹5.5-7.5 LPA',
      openings: 7,
      requirements: 'React Native, Node.js, Blockchain basics',
      status: 'Open',
      logo: 'https://placehold.co/80x40/06B6D4/FFFFFF?text=KeralaFin',
    },
    {
      name: 'SkillSync Solutions',
      role: 'Quality Assurance Engineer',
      location: 'Thiruvananthapuram / Remote',
      salary: '₹4-5.8 LPA',
      openings: 12,
      requirements: 'Selenium, Cypress, API Testing',
      status: 'Open',
      logo: 'https://placehold.co/80x40/7C3AED/FFFFFF?text=SkillSync',
    },
  ];

  const handleApply = (company: string) => {
    alert(`Application submitted to ${company}! Check status in Placements page.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Career opportunities"
        title="Companies"
        description="Browse verified companies hiring ASAP Kerala graduates. Apply directly with your skill passport and course certificates."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {studentDashboardKpis.slice(0, 4).map((kpi) => (
          <StatCard key={kpi.label} label={kpi.label} value={kpi.value} />
        ))}
      </div>

      <SurfaceSection title="Open Positions">
        <div className="grid gap-6 md:grid-cols-2">
          {companies.map((company, index) => (
            <div key={company.name} className="card-premium p-6 hover:shadow-card-hover">
              <div className="flex items-start justify-between">
                <img src={company.logo} alt={company.name} className="h-10 w-auto" />
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  company.status === 'Open' ? 'bg-primary/10 text-primary-dark' : 'bg-accent/10 text-accent'
                }`}>
                  {company.status}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-900">{company.role}</h3>
              <p className="mt-2 text-sm text-slate-600">{company.name}</p>

              <div className="mt-4 space-y-2 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <Building2 className="h-3 w-3" />
                  {company.location}
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-900">₹{company.salary}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>{company.openings} openings</span>
                </div>
                <p className="mt-2 leading-relaxed">{company.requirements}</p>
              </div>

              <button
                className="btn-primary mt-6 w-full"
                onClick={() => handleApply(company.name)}
              >
                <Send className="h-4 w-4" />
                Apply Now
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </SurfaceSection>

      <SurfaceSection title="Eligibility Check">
        <div className="grid gap-4 md:grid-cols-2">
          {enrolledCourses.slice(0, 2).map((course) => (
            <div key={course.title} className="card-premium p-5">
              <h4 className="font-semibold text-slate-900">{course.title}</h4>
              <p className="mt-2 text-sm text-slate-600">{course.mode}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-slate-500">Progress: {course.progress}%</span>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  course.progress > 70 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {course.progress > 70 ? 'Placement Ready' : 'Continue'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </SurfaceSection>
    </div>
  );
}

