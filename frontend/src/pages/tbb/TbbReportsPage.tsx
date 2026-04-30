
import { PageHeader, SurfaceSection } from '../../components/ui';
import { ReportPieOrBar } from '../../components/Charts';

const reportData = {
  mobilisation: ['Leads: 11,240', 'Billboard: 6,800', 'Digital: 4,440', 'Conversion: 31%'],
  enrolment: ['Total Students: 4,812', 'This Month: 847', 'Course Wise: 156', 'Growth: +12%'],
  fee: ['Total Revenue: Rs. 1.82 Cr', 'Pending: Rs. 14.6L', 'UPI: 58%', 'Card: 32%'],
  subscription: ['Active: 2,013', 'Monthly Revenue: Rs. 14.8L', 'Churn: 4.2%', 'Renewals: 71%'],
};

export function TbbReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Executive Dashboard"
        title="Reports Module (Critical)"
        description="Mobilisation, enrolment, fee collection, subscription analytics with visual trends and export options."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <SurfaceSection title="Mobilisation Report">
          <ReportPieOrBar title="Lead Sources" metrics={reportData.mobilisation} />
        </SurfaceSection>
        <SurfaceSection title="Enrolment Report">
          <ReportPieOrBar title="Student Growth" metrics={reportData.enrolment} />
        </SurfaceSection>
        <SurfaceSection title="Fee Payment Report">
          <ReportPieOrBar title="Revenue Breakdown" metrics={reportData.fee} />
        </SurfaceSection>
        <SurfaceSection title="Subscription Report">
          <ReportPieOrBar title="Membership Health" metrics={reportData.subscription} />
        </SurfaceSection>
      </div>

      <SurfaceSection title="Export Options">
        <div className="flex flex-wrap gap-3">
          <button className="btn-primary inline-flex items-center gap-2">
            Download Mobilisation PDF
          </button>
          <button className="btn-primary inline-flex items-center gap-2">
            Export Enrolment XLSX
          </button>
        </div>
      </SurfaceSection>
    </div>
  );
}

