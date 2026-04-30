import { ArrowRight, MapPin, Sparkles, Send } from 'lucide-react';
import { PageHeader, SurfaceSection } from '../../components/ui';
import { enrolledCourses } from '../../data/enhancedMockData';

export function StudentInternshipsPage() {
  const internships = [
    {
      id: 1,
      company: 'CodeHarbor Technologies',
      title: 'Frontend Development Intern',
      duration: '3 months',
      stipend: '₹8,000 / month',
      location: 'Kochi (Hybrid)',
      requirements: 'React, Tailwind CSS, Basic JavaScript',
      status: 'Open',
      skillsMatch: 92,
      logo: 'https://placehold.co/80x40/165C3F/FFFFFF?text=CodeHarbor',
    },
    {
      id: 2,
      company: 'MediCore Healthcare',
      title: 'Medical Coding Intern',
      duration: '6 months',
      stipend: '₹6,500 / month',
      location: 'Ernakulam',
      requirements: 'Medical terminology, ICD-10, Data entry accuracy',
      status: 'Open',
      skillsMatch: 88,
      logo: 'https://placehold.co/80x40/E65100/FFFFFF?text=MediCore',
    },
    {
      id: 3,
      company: 'DataNest Analytics',
      title: 'Data Analyst Intern',
      duration: '4 months',
      stipend: '₹10,000 / month',
      location: 'Remote',
      requirements: 'Excel, SQL, Basic visualization',
      status: 'Shortlisted',
      skillsMatch: 95,
      logo: 'https://placehold.co/80x40/C8A456/FFFFFF?text=DataNest',
    },
    {
      id: 4,
      company: 'FinAxis Solutions',
      title: 'Business Analyst Intern',
      duration: '3 months',
      stipend: '₹7,500 / month',
      location: 'Thiruvananthapuram',
      requirements: 'Excel, PowerPoint, Stakeholder communication',
      status: 'Open',
      skillsMatch: 78,
      logo: 'https://placehold.co/80x40/3D9E6F/FFFFFF?text=FinAxis',
    },
  ];

  const handleApply = (internship: any) => {
    alert(`Application submitted for ${internship.title} at ${internship.company}!\nStatus: ${internship.status === 'Open' ? 'Under Review' : internship.status}\nCheck Placements page for updates.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Career opportunities"
        title="Internships"
        description="Apply to verified internships matching your enrolled courses and skill passport. Mentor approval accelerates shortlisting."
      />

      <SurfaceSection title="Available Internships">
        <div className="grid gap-6 md:grid-cols-2">
          {internships.map((internship) => (
            <div key={internship.id} className="card-premium p-6 hover:shadow-card-hover">
              <div className="flex items-start justify-between">
                <img src={internship.logo} alt={internship.company} className="h-10 w-auto" />
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    internship.status === 'Open' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {internship.status}
                  </span>
                  <span className="text-xs font-semibold text-slate-600">Match: {internship.skillsMatch}%</span>
                </div>
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-900">{internship.title}</h3>
              <p className="mt-1 text-sm font-semibold text-slate-900">{internship.company}</p>

              <div className="mt-4 space-y-3 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  {internship.duration}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {internship.location}
                </div>
                <div className="font-semibold text-slate-900">₹{internship.stipend}</div>
                <p className="leading-relaxed">{internship.requirements}</p>
              </div>

              <button
                className="btn-primary mt-6 w-full"
                onClick={() => handleApply(internship)}
                disabled={internship.status !== 'Open'}
              >
                <Send className="h-4 w-4" />
                {internship.status === 'Open' ? 'Apply Now' : 'Applied'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </SurfaceSection>

      <SurfaceSection title="Your Matching Skills">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {enrolledCourses.slice(0, 4).map((course) => (
            <div key={course.title} className="text-center">
              <div className="mx-auto h-12 w-12 rounded-2xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-900">{course.title.split(' ')[0]}</p>
              <p className="text-xs text-slate-500">{course.mentor.split(',')[0]}</p>
              <div className="mt-2 inline-flex items-center gap-1 text-xs text-emerald-600 font-semibold">
                92% Match
              </div>
            </div>
          ))}
        </div>
      </SurfaceSection>
    </div>
  );
}

