import { CheckCircle2, ChevronLeft } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loadPublicCourses } from '../data/adminContentStore';
import { useAuth } from '../contexts/AuthContext';

const keralaLogo = 'https://asapkerala.gov.in/wp-content/uploads/2022/04/Government_of_Kerala_Logo.png';
const asapLogo = 'https://asapkerala.gov.in/wp-content/uploads/2021/10/ASAP-logo-28-1.png';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  college: '',
  course: '',
  aadhaar: '',
  password: '',
};

export default function Register() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { registerStudent } = useAuth();
  const websiteCourses = loadPublicCourses();
  const navigate = useNavigate();

  const updateField = (field: keyof typeof initialForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = registerStudent(form);

    if (!result.ok) {
      setError(result.message);
      setMessage('');
      return;
    }

    setError('');
    setMessage(result.message);
    const nextEmail = encodeURIComponent(form.email);
    const nextCourse = encodeURIComponent(form.course);
    setTimeout(() => {
      navigate(`/info/all-courses?email=${nextEmail}&course=${nextCourse}`);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-surface px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-primary-dark">
          <ChevronLeft className="h-4 w-4" />
          Back to website
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="card-premium p-8">
            <div className="flex items-center gap-3">
              <img src={keralaLogo} alt="Government of Kerala" className="h-12 w-12 rounded-full bg-white p-1 object-contain shadow-sm" />
              <img src={asapLogo} alt="ASAP Kerala" className="h-14 w-auto object-contain" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-dark">Student Registration</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">Register for ASAP Kerala Programmes</h1>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Register first to create your student account. After registration, purchase a course from the website,
              then log in to the student dashboard with the same email and password.
            </p>

            <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">Name</label>
                <input
                  className="input-field"
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  placeholder="Student full name"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
                <input
                  className="input-field"
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Mobile number</label>
                <input
                  className="input-field"
                  value={form.phone}
                  onChange={(event) => updateField('phone', event.target.value)}
                  placeholder="9895001000"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">College / Institute</label>
                <input
                  className="input-field"
                  value={form.college}
                  onChange={(event) => updateField('college', event.target.value)}
                  placeholder="College or institute name"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Course</label>
                <select
                  className="input-field"
                  value={form.course}
                  onChange={(event) => updateField('course', event.target.value)}
                  required
                >
                  <option value="">Select a website course</option>
                  {websiteCourses.map((course) => (
                    <option key={course.id} value={course.title}>
                      {course.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Aadhaar number</label>
                <input
                  className="input-field"
                  value={form.aadhaar}
                  onChange={(event) => updateField('aadhaar', event.target.value)}
                  placeholder="12 digit Aadhaar"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
                <input
                  className="input-field"
                  type="password"
                  value={form.password}
                  onChange={(event) => updateField('password', event.target.value)}
                  placeholder="Create password"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                {error ? <p className="rounded-lg bg-orange-50 px-4 py-3 text-sm text-orange-700">{error}</p> : null}
                {message ? (
                  <div className="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4" />
                    <div>
                      <p>{message}</p>
                      <Link to="/info/all-courses" className="mt-2 inline-flex font-semibold text-primary-dark">
                        Continue to course purchase
                      </Link>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="sm:col-span-2 flex flex-wrap gap-3">
                <button type="submit" className="btn-primary">
                  Register now
                </button>
                {/* Purchase course button hidden */}
                <Link
                  to="/login"
                  className="inline-flex items-center rounded-lg border border-grayBorder px-5 py-2.5 font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Go to login
                </Link>
              </div>
            </form>
          </div>

          
        </div>
      </div>
    </div>
  );
}
