import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { DashboardShell } from './components/DashboardShell';
import {
  STUDENT_NAV_ITEMS,
  TBB_NAV_ITEMS,
  publicPageLookup,
  siteNavGroups,
} from './data/siteData';
import { useAuth } from './contexts/AuthContext';
import { Home } from './pages/Home';
import Login from './pages/Login';
import { PublicInfoPage } from './pages/PublicInfoPage';
import Register from './pages/Register';
import { StudentCoursesPage } from './pages/student/StudentCoursesPage';
import { StudentDashboardPage } from './pages/student/StudentDashboardPage';
import { StudentDemoVideosPage } from './pages/student/StudentDemoVideosPage';
import { StudentDoubtPage } from './pages/student/StudentDoubtPage';
import { StudentFeePaymentPage } from './pages/student/StudentFeePaymentPage';
import { StudentFeedbackPage } from './pages/student/StudentFeedbackPage';
import { StudentForumPage } from './pages/student/StudentForumPage';
import { StudentGamificationPage } from './pages/student/StudentGamificationPage';
import { StudentAiChatbotPage } from './pages/student/StudentAiChatbotPage';
import { StudentAttendancePage } from './pages/student/StudentAttendancePage';
import { StudentGenericModulePage } from './pages/student/StudentGenericModulePage';
import { StudentLmsSectionPage } from './pages/student/StudentLmsSectionPage';
import { StudentCoinManagementPage } from './pages/student/StudentCoinManagementPage';
import { StudentProfilePage } from './pages/student/StudentProfilePage';
import { StudentRaiseTicketPage } from './pages/student/StudentRaiseTicketPage';
import { StudentRedeemPage } from './pages/student/StudentRedeemPage';
import { StudentResultsPage } from './pages/student/StudentResultsPage';
import { StudentResumeBuilderPage } from './pages/student/StudentResumeBuilderPage';
import { StudentStorePage } from './pages/student/StudentStorePage';
import { StudentSubmitAssignmentPage } from './pages/student/StudentSubmitAssignmentPage';
import { StudentTestsPage } from './pages/student/StudentTestsPage';
import { StudentTimelinePage } from './pages/student/StudentTimelinePage';
import { StudentCartPage } from './pages/student/StudentCartPage';
import { StudentPaymentHistoryPage } from './pages/student/StudentPaymentHistoryPage';
import { StudentRefundPage } from './pages/student/StudentRefundPage';
import { StudentLiveClassesPage } from './pages/student/StudentLiveClassesPage';
import { BatchManagementPage } from './pages/tbb/BatchManagementPage';
import { CertificateManagementPage } from './pages/tbb/CertificateManagementPage';
import { CreateCoursePage } from './pages/tbb/CreateCoursePage';
import { CreateUserPage } from './pages/tbb/CreateUserPage';
import { EventManagementPage } from './pages/tbb/EventManagementPage';
import { FinalAssessmentPage } from './pages/tbb/FinalAssessmentPage';
import { GameZonePage } from './pages/tbb/GameZonePage';
import { InterOfficeCommunicationPage } from './pages/tbb/InterOfficeCommunicationPage';
import { InternalAssessmentPage } from './pages/tbb/InternalAssessmentPage';
import { InternshipManagementPage } from './pages/tbb/InternshipManagementPage';
import { LinkTrainerMentorPage } from './pages/tbb/LinkTrainerMentorPage';
import { MediaGalleryPage } from './pages/tbb/MediaGalleryPage';
import { ModifiedUserPage } from './pages/tbb/ModifiedUserPage';
import { PlacementManagementPage } from './pages/tbb/PlacementManagementPage';
import { PublishTimetablePage } from './pages/tbb/PublishTimetablePage';
import { SkillCardPage } from './pages/tbb/SkillCardPage';
import { SkillCoinPage } from './pages/tbb/SkillCoinPage';
import { SkillPassportPage } from './pages/tbb/SkillPassportPage';
import { SubscriptionManagementPage } from './pages/tbb/SubscriptionManagementPage';
import { TestResultsPage } from './pages/tbb/TestResultsPage';
import { TrackProgressPage } from './pages/tbb/TrackProgressPage';
import { TbbOverviewPage } from './pages/tbb/TbbOverviewPage';
import { TbbReportsPage } from './pages/tbb/TbbReportsPage';
import { UploadBulkDashboardPage } from './pages/tbb/UploadBulkDashboardPage';
import { VirtualRealityPage } from './pages/tbb/VirtualRealityPage';

function AuthGate() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

function RoleGate({ role }: { role: 'admin' | 'student' }) {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== role) {
    return <Navigate to={user.role === 'admin' ? '/tbb' : '/student/dashboard'} replace />;
  }

  return <Outlet />;
}

function StudentRouteResolver() {
  return <Outlet />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home navGroups={siteNavGroups} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/info/:slug" element={<PublicInfoPage pageLookup={publicPageLookup} />} />

        <Route element={<AuthGate />}>
          <Route element={<RoleGate role="admin" />}>
            <Route
              path="/tbb"
              element={<DashboardShell title="Talent Base Builder Admin" navItems={TBB_NAV_ITEMS} />}
            >
              <Route index element={<TbbOverviewPage />} />
              <Route path="create-user" element={<CreateUserPage />} />
              <Route path="upload-bulk-dashboard" element={<UploadBulkDashboardPage />} />
              <Route path="modified-user" element={<ModifiedUserPage />} />
              <Route path="create-course" element={<CreateCoursePage />} />
              <Route path="event-management" element={<EventManagementPage />} />
              <Route path="link-trainer-mentor" element={<LinkTrainerMentorPage />} />
              <Route path="publish-timetable" element={<PublishTimetablePage />} />
              <Route path="track-progress" element={<TrackProgressPage />} />
              <Route path="media-gallery" element={<MediaGalleryPage />} />
              <Route path="internal-assessment" element={<InternalAssessmentPage />} />
              <Route path="final-assessment" element={<FinalAssessmentPage />} />
              <Route path="batch-management" element={<BatchManagementPage />} />
              <Route path="certificate-management" element={<CertificateManagementPage />} />
              <Route path="test-results" element={<TestResultsPage />} />
              <Route path="placement-management" element={<PlacementManagementPage />} />
              <Route path="internship-management" element={<InternshipManagementPage />} />
              <Route path="game-zone" element={<GameZonePage />} />
              <Route path="virtual-reality" element={<VirtualRealityPage />} />
              <Route path="skill-coin" element={<SkillCoinPage />} />
              <Route path="subscription-management" element={<SubscriptionManagementPage />} />
              <Route path="skill-card" element={<SkillCardPage />} />
              <Route path="skill-passport" element={<SkillPassportPage />} />
              <Route path="inter-office-communication" element={<InterOfficeCommunicationPage />} />
              <Route path="reports" element={<TbbReportsPage />} />
            </Route>
          </Route>

          <Route element={<RoleGate role="student" />}>
            <Route
              path="/student"
              element={<DashboardShell title="Student Portal" navItems={STUDENT_NAV_ITEMS} />}
            >
              <Route index element={<StudentDashboardPage />} />
              <Route element={<StudentRouteResolver />}>
                <Route path="dashboard" element={<StudentDashboardPage />} />
                <Route path="my-courses" element={<StudentCoursesPage />} />
                <Route path="attendance" element={<StudentAttendancePage />} />
                <Route path="live-classes" element={<StudentLiveClassesPage />} />
                <Route path="submit-assignment" element={<StudentSubmitAssignmentPage />} />
                <Route path="assignment-doubt" element={<StudentDoubtPage />} />
                <Route path="take-test" element={<StudentTestsPage />} />
                <Route path="test-results" element={<StudentResultsPage />} />
                <Route path="marketplace" element={<StudentStorePage />} />
                <Route path="cart" element={<StudentCartPage />} />
                <Route path="payment-history" element={<StudentPaymentHistoryPage />} />
                <Route path="refunds" element={<StudentRefundPage />} />
                <Route path="raise-ticket" element={<StudentRaiseTicketPage />} />
                <Route path="fee-payment" element={<StudentFeePaymentPage />} />
                <Route path="skill-wallet" element={<StudentGenericModulePage moduleKey="skill-wallet" />} />
                <Route path="skill-coins" element={<StudentGenericModulePage moduleKey="skill-coins" />} />
                <Route path="memberships" element={<StudentGenericModulePage moduleKey="memberships" />} />
                <Route path="subscriptions" element={<StudentGenericModulePage moduleKey="subscriptions" />} />
                <Route path="internships" element={<StudentGenericModulePage moduleKey="internships" />} />
                <Route path="placements" element={<StudentGenericModulePage moduleKey="placements" />} />
                <Route path="career-path" element={<StudentGenericModulePage moduleKey="career-path" />} />
                <Route path="training-path" element={<StudentGenericModulePage moduleKey="training-path" />} />
                <Route path="communities" element={<StudentGenericModulePage moduleKey="communities" />} />
                <Route path="mentors" element={<StudentGenericModulePage moduleKey="mentors" />} />
                <Route path="coordinators" element={<StudentGenericModulePage moduleKey="coordinators" />} />
                <Route path="newsletter" element={<StudentGenericModulePage moduleKey="newsletter" />} />
                <Route path="direct-mailers" element={<StudentGenericModulePage moduleKey="direct-mailers" />} />
                <Route path="invitations" element={<StudentGenericModulePage moduleKey="invitations" />} />
                <Route path="billboard-campaigns" element={<StudentGenericModulePage moduleKey="billboard-campaigns" />} />
                <Route path="lms-section" element={<StudentLmsSectionPage />} />
                <Route path="demo-videos" element={<StudentDemoVideosPage />} />
                <Route path="profile" element={<StudentProfilePage />} />
                <Route path="my-profile" element={<StudentProfilePage />} />
                <Route path="course-timeline" element={<StudentTimelinePage />} />
                <Route path="test-management" element={<StudentTestsPage />} />
                <Route path="result-management" element={<StudentResultsPage />} />
                <Route path="gamification" element={<StudentGamificationPage />} />
                <Route path="coin-management" element={<StudentCoinManagementPage />} />
                <Route path="redeem-coins" element={<StudentRedeemPage />} />
                <Route path="vibes-store" element={<StudentStorePage />} />
                <Route path="forum-discussion" element={<StudentForumPage />} />
                <Route path="feedback" element={<StudentFeedbackPage />} />
                <Route path="doubt-session" element={<StudentDoubtPage />} />
                <Route path="resume-builder" element={<StudentResumeBuilderPage />} />
                <Route path="ai-chatbot" element={<StudentAiChatbotPage />} />
              </Route>
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
