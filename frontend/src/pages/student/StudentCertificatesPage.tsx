// Removed unused imports

import { useState } from 'react';
import { FileText, CheckCircle2, Download, ShieldCheck } from "lucide-react";
import { PageHeader, SurfaceSection, ActionFeedback } from '../../components/ui';

export function StudentCertificatesPage() {
  const [activeTab, setActiveTab] = useState<'request' | 'download'>('request');
  const [message, setMessage] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');

  const courses = [
    { id: 'react', title: 'React Frontend Engineering', status: 'Eligible', issued: false },
    { id: 'data-analytics', title: 'Data Analytics Essentials', status: 'Pending Internal Assessment', issued: false },
    { id: 'medical-coding', title: 'Medical Coding & Billing', status: 'Issued', issued: true },
    { id: 'digital-marketing', title: 'Digital Marketing Executive', status: 'Eligible', issued: false },
  ];

  const certificates = [
    {
      id: 'cert-001',
      course: 'React Frontend Engineering',
      issueDate: '18 Apr 2026',
      certId: 'CERT-2026-RFE-001',
      status: 'Issued & Verified',
      downloadUrl: '#',
      logo: 'https://placehold.co/120x80/165C3F/FFFFFF?text=React+Cert',
    },
    {
      id: 'cert-002',
      course: 'Medical Coding & Billing',
      issueDate: '12 Mar 2026',
      certId: 'CERT-2026-MCB-045',
      status: 'Issued',
      downloadUrl: '#',
      logo: 'https://placehold.co/120x80/E65100/FFFFFF?text=Medical+Coding',
    },
  ];

  const handleRequestCertificate = () => {
    if (!selectedCourse) {
      setMessage('Please select a course first.');
      return;
    }
    setMessage(`Certificate request submitted for ${selectedCourse}. TBB will review within 48 hours.`);
  };

  const handleDownload = (certId: string) => {
    alert(`Downloading certificate ${certId}...\n(Real implementation would trigger PDF download)`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Academic records"
        title="Certificates"
        description="Request course completion certificates after assessment clearance. Download verified digital certificates for placements and skill passport."
      />

      <ActionFeedback message={message} />

      <div className="flex bg-slate-50 p-1 rounded-xl">
        <button
          className={`flex-1 py-3 px-4 text-sm font-semibold rounded-lg transition ${
            activeTab === 'request'
              ? 'bg-white shadow-sm text-slate-900'
              : 'text-slate-500 hover:text-slate-700'
          }`}
          onClick={() => setActiveTab('request')}
        >
          Request Certificate
        </button>
        <button
          className={`flex-1 py-3 px-4 text-sm font-semibold rounded-lg transition ${
            activeTab === 'download'
              ? 'bg-white shadow-sm text-slate-900'
              : 'text-slate-500 hover:text-slate-700'
          }`}
          onClick={() => setActiveTab('download')}
        >
          Download Certificates
        </button>
      </div>

      {activeTab === 'request' && (
        <SurfaceSection title="Request Course Certificate">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Select Course</label>
              <select
                className="input-field w-full"
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
              >
                <option value="">Choose course...</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.title} disabled={course.issued}>
                    {course.title} — {course.status}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {courses.map((course) => (
                <div key={course.id} className="card-premium p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-slate-900">{course.title}</h4>
                      <p className="text-sm text-slate-500">{course.status}</p>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      course.status === 'Issued' ? 'bg-emerald-100 text-emerald-700' 
                      : course.status === 'Eligible' ? 'bg-primary-100 text-primary-dark'
                      : 'bg-amber-100 text-amber-700'
                    }`}>
                      {course.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              className="btn-primary inline-flex items-center gap-2 w-full md:w-auto"
              onClick={handleRequestCertificate}
              disabled={!selectedCourse}
            >
              <FileText className="h-4 w-4" />
              Submit Certificate Request
            </button>
          </div>
        </SurfaceSection>
      )}

      {activeTab === 'download' && (
        <SurfaceSection title="Download Your Certificates">
          <div className="grid gap-6 md:grid-cols-2">
            {certificates.map((cert) => (
              <div key={cert.id} className="card-premium p-6 hover:shadow-card-hover">
                <div className="flex items-center gap-3 mb-4">
                  <img src={cert.logo} alt={cert.course} className="h-16 w-24 object-contain rounded-lg" />
                  <div>
                    <h4 className="font-bold text-slate-900">{cert.course}</h4>
                    <p className="text-sm text-slate-500">ID: {cert.certId}</p>
                    <p className="text-xs text-slate-400">Issued: {cert.issueDate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-emerald-600 font-semibold mb-4">
                  <CheckCircle2 className="h-4 w-4" />
                  {cert.status}
                </div>
                <button
                  className="btn-primary w-full flex items-center gap-2"
                  onClick={() => handleDownload(cert.certId)}
                >
                  <Download className="h-4 w-4" />
                  Download PDF Certificate
                </button>
              </div>
            ))}
          </div>

          {certificates.length === 0 && (
            <div className="text-center py-12">
              <ShieldCheck className="h-12 w-12 mx-auto text-slate-400 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No certificates available</h3>
              <p className="text-sm text-slate-500">Complete your courses and assessments to become eligible.</p>
            </div>
          )}
        </SurfaceSection>
      )}
    </div>
  );
}

