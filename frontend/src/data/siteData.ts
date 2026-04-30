import {
 
  Briefcase,
  Building2,
  CalendarDays,
  CheckCircle,
  Coins,
  Download,
  FileBarChart2,
  FileSpreadsheet,
  FileText,
  FolderKanban,
  Gift,
  GraduationCap,
  LayoutGrid,
  Mail,
  MonitorPlay,
  Receipt,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserCog,
  Users,
  Video,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type NavGroup = {
  title: string;
  items: {
    label: string;
    slug: string;
    officialUrl: string;
    summary: string;
  }[];
};

export type DashboardNavItem = {
  label: string;
  icon: LucideIcon;
  path?: string;
  children?: {
    label: string;
    path: string;
    icon: LucideIcon;
  }[];
};

export type ModuleField = {
  label: string;
  type: 'text' | 'textarea' | 'date' | 'time' | 'number' | 'file' | 'toggle' | 'select' | 'url';
  placeholder?: string;
  options?: string[];
  helper?: string;
};

export type ModuleConfig = {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  stats: { label: string; value: string; tone?: 'default' | 'accent' }[];
  actions: string[];
  fields: ModuleField[];
  columns: string[];
  rows: string[][];
};

export type StudentModuleNavGroup = DashboardNavItem;

export const siteNavGroups: NavGroup[] = [
  {
    title: 'About',
    items: [
      {
        label: 'About Us',
        slug: 'about-us',
        officialUrl: 'https://asapkerala.gov.in/about-us/',
        summary: 'Institutional profile, milestones, mission, and board of directors.',
      },
      {
        label: 'Initiatives',
        slug: 'initiatives',
        officialUrl: 'https://asapkerala.gov.in/initiatives/',
        summary: 'Flagship skilling initiatives, outreach programmes, and ecosystem projects.',
      },
      {
        label: 'Community Skill Parks',
        slug: 'community-skill-parks',
        officialUrl: 'https://asapkerala.gov.in/community-skill-parks/',
        summary: 'Regional learning hubs, infrastructure, and training access points.',
      },
      {
        label: 'Training Centres',
        slug: 'training-centre',
        officialUrl: 'https://asapkerala.gov.in/training-centre/',
        summary: 'Centre network and district-wise access for learners and institutions.',
      },
    ],
  },
  {
    title: 'Learning',
    items: [
      {
        label: 'All Courses',
        slug: 'all-courses',
        officialUrl: 'https://asapkerala.gov.in/courses/',
        summary: 'Course catalogue across IT, finance, healthcare, media, and more.',
      },
      {
        label: 'NCVET Approved ASAP Courses',
        slug: 'ncvet-approved-courses',
        officialUrl: 'https://asapkerala.gov.in/ncvet-approved-asap-courses/',
        summary: 'Nationally aligned and approved skilling pathways.',
      },
      {
        label: 'Assessment & Certification',
        slug: 'assessment-certification',
        officialUrl: 'https://asapkerala.gov.in/assessment-certification/',
        summary: 'Evaluation, certification, and accredited competency validation services.',
      },
      {
        label: 'Accredited Training Bodies',
        slug: 'accredited-training-bodies',
        officialUrl: 'https://asapkerala.gov.in/accreditation-affiliation-of-training-bodies/',
        summary: 'Affiliated training bodies and approved delivery partners.',
      },
    ],
  },
  {
    title: 'Opportunities',
    items: [
      {
        label: 'Careerlink',
        slug: 'careerlink',
        officialUrl: 'https://asapkerala.gov.in/careerlink/',
        summary: 'Placement-oriented access to employers and employability support.',
      },
      {
        label: 'Placements',
        slug: 'placements',
        officialUrl: 'https://asapkerala.gov.in/placements/',
        summary: 'Open roles, placement support, and hiring partnerships.',
      },
      {
        label: 'Internships',
        slug: 'internships',
        officialUrl: 'https://asapkerala.gov.in/internships/',
        summary: 'Structured internship opportunities and application flow.',
      },
      {
        label: 'ASAP Connect',
        slug: 'asap-connect',
        officialUrl: 'https://asapkerala.gov.in/asap-connect/',
        summary: 'Talent Base Builders ecosystem and connected learner experiences.',
      },
      {
        label: 'Careers',
        slug: 'careers',
        officialUrl: 'https://asapkerala.gov.in/careers/',
        summary: 'Open positions, rank lists, and recruitment notices.',
      },
    ],
  },
  {
    title: 'Media',
    items: [
      {
        label: 'Events',
        slug: 'events',
        officialUrl: 'https://asapkerala.gov.in/events/',
        summary: 'Calendar of training sessions, campaigns, and engagements.',
      },
      {
        label: 'News',
        slug: 'news',
        officialUrl: 'https://asapkerala.gov.in/news/',
        summary: 'Latest updates from ASAP Kerala and partner ecosystem.',
      },
      {
        label: 'Press',
        slug: 'press',
        officialUrl: 'https://asapkerala.gov.in/press/',
        summary: 'Press mentions, releases, and institutional announcements.',
      },
      {
        label: 'Gallery',
        slug: 'gallery',
        officialUrl: 'https://asapkerala.gov.in/gallery/',
        summary: 'Photo and media highlights from programmes and events.',
      },
      {
        label: 'Reports',
        slug: 'reports',
        officialUrl: 'https://asapkerala.gov.in/reports/',
        summary: 'Published reports, operational highlights, and outcomes.',
      },
    ],
  },
  {
    title: 'Governance',
    items: [
      {
        label: 'Noticeboard',
        slug: 'noticeboard',
        officialUrl: 'https://asapkerala.gov.in/noticeboard/',
        summary: 'Official circulars, notices, and candidate updates.',
      },
      {
        label: 'Tenders',
        slug: 'tenders',
        officialUrl: 'https://asapkerala.gov.in/tenders/',
        summary: 'Procurement opportunities and tender documents.',
      },
      {
        label: 'RTI Act',
        slug: 'rti-act',
        officialUrl: 'https://asapkerala.gov.in/rti-act/',
        summary: 'Right to Information resources and disclosures.',
      },
      {
        label: 'Refund Policy',
        slug: 'refund-policy',
        officialUrl: 'https://asapkerala.gov.in/refund-policy/',
        summary: 'Refund and fee policy references for applicants.',
      },
      {
        label: 'Grievances / Feedback',
        slug: 'grievances-feedback',
        officialUrl: 'https://asapkerala.gov.in/grievances-feedback/',
        summary: 'Feedback and grievance escalation channels.',
      },
      {
        label: 'Connect With Us',
        slug: 'connect-with-us',
        officialUrl: 'https://asapkerala.gov.in/connect-with-us/',
        summary: 'Registered office, contacts, email, and support access.',
      },
    ],
  },
];

export const publicPageLookup = Object.fromEntries(
  siteNavGroups.flatMap((group) => group.items.map((item) => [item.slug, { ...item, group: group.title }])),
);

export const TBB_NAV_ITEMS: DashboardNavItem[] = [
  { label: 'Overview', path: '/tbb', icon: LayoutGrid },
  {
    label: 'User Management',
    icon: Users,
    children: [
      { label: 'Create User', path: '/tbb/create-user', icon: Users },
      { label: 'Upload Bulk Dashboard', path: '/tbb/upload-bulk-dashboard', icon: FileSpreadsheet },
      { label: 'Modified User', path: '/tbb/modified-user', icon: UserCog },
    ],
  },
  {
    label: 'Learning Management',
    icon: GraduationCap,
    children: [
      { label: 'Create Course', path: '/tbb/create-course', icon: GraduationCap },
      { label: 'Event Management', path: '/tbb/event-management', icon: CalendarDays },
      { label: 'Link to Trainer / Mentor', path: '/tbb/link-trainer-mentor', icon: UserCog },
      { label: 'Publish Timetable', path: '/tbb/publish-timetable', icon: CalendarDays },
      { label: 'Track Progress', path: '/tbb/track-progress', icon: FileBarChart2 },
      { label: 'Media Gallery', path: '/tbb/media-gallery', icon: Video },
    ],
  },
  {
    label: 'Scheduled Assessment',
    icon: ScrollText,
    children: [
      { label: 'Internal', path: '/tbb/internal-assessment', icon: ScrollText },
      { label: 'Final', path: '/tbb/final-assessment', icon: ShieldCheck },
    ],
  },
  { label: 'Batch Management', path: '/tbb/batch-management', icon: FolderKanban },
  {
    label: 'Manage Results',
    icon: Trophy,
    children: [
      { label: 'Certificate', path: '/tbb/certificate-management', icon: Trophy },
      { label: 'Test', path: '/tbb/test-results', icon: FileBarChart2 },
    ],
  },
  {
    label: 'Employment',
    icon: Briefcase,
    children: [
      { label: 'Placement Management', path: '/tbb/placement-management', icon: Briefcase },
      { label: 'Internship', path: '/tbb/internship-management', icon: Sparkles },
    ],
  },
  {
    label: 'Entertainment Zone',
    icon: MonitorPlay,
    children: [
      { label: 'Game Zone', path: '/tbb/game-zone', icon: MonitorPlay },
      { label: 'Virtual Reality', path: '/tbb/virtual-reality', icon: Video },
    ],
  },
  {
    label: 'Skill Wallet',
    icon: Coins,
    children: [
      { label: 'Skill Coin', path: '/tbb/skill-coin', icon: Coins },
      { label: 'Subscription', path: '/tbb/subscription-management', icon: Receipt },
      { label: 'Skill Card', path: '/tbb/skill-card', icon: Gift },
      { label: 'Skill Passport', path: '/tbb/skill-passport', icon: ShieldCheck },
    ],
  },
  { label: 'Inter Office Communication', path: '/tbb/inter-office-communication', icon: Mail },
];

export const STUDENT_NAV_ITEMS: DashboardNavItem[] = [
  { label: 'Dashboard', path: '/student/dashboard', icon: LayoutGrid },
  { label: 'Profile', path: '/student/profile', icon: Users },
  { label: 'Attendance', path: '/student/attendance', icon: CheckCircle },
  { label: 'My Courses', path: '/student/my-courses', icon: GraduationCap },
  { label: 'Demo Video', path: '/student/demo-videos', icon: Video },
  {
    label: 'Assignment',
    icon: ScrollText,
    children: [
      { label: 'Submit Assignment', path: '/student/submit-assignment', icon: ScrollText },
      { label: 'Doubt in Assignment', path: '/student/assignment-doubt', icon: Mail },
    ],
  },
  {
    label: 'Test Management & Result',
    icon: FileBarChart2,
    children: [
      { label: 'Test', path: '/student/take-test', icon: ScrollText },
      { label: 'View Results', path: '/student/test-results', icon: Trophy },
    ],
  },
  {
    label: 'Vibes MarketPlace',
    icon: Gift,
    children: [
      { label: 'Browse Products', path: '/student/marketplace', icon: Gift },
      { label: 'My Cart', path: '/student/cart', icon: Receipt },
      { label: 'Payment History', path: '/student/payment-history', icon: FileBarChart2 },
    ],
  },
  { label: 'Refund Management', path: '/student/refunds', icon: ShieldCheck },
  { label: 'Raise A Ticket', path: '/student/raise-ticket', icon: Mail },
  {
    label: 'Skill Wallet',
    icon: Coins,
    children: [
      { label: 'Coins Management', path: '/student/coin-management', icon: Coins },
      { label: 'Skill Wallet', path: '/student/skill-wallet', icon: ShieldCheck },
      { label: 'Skill Coins', path: '/student/skill-coins', icon: Coins },
      { label: 'Rewards', path: '/student/redeem-coins', icon: Gift },
      { label: 'Memberships', path: '/student/memberships', icon: Users },
      { label: 'Subscriptions', path: '/student/subscriptions', icon: Receipt },
    ],
  },
  {
    label: 'Entertainment Management',
    icon: Sparkles,
    children: [
      { label: 'Gamifications', path: '/student/gamification', icon: MonitorPlay },
    ],
  },
  { label: 'Resume Builder', path: '/student/resume-builder', icon: FileText },
  {
    label: 'Career & Training',
    icon: Briefcase,
    children: [
      { label: 'Companies', path: '/student/companies', icon: Building2 },
      { label: 'Internships', path: '/student/internships', icon: Sparkles },
      { label: 'Placements', path: '/student/placements', icon: Briefcase },
      { label: 'Career Path', path: '/student/career-path', icon: Briefcase },
      { label: 'Training Path', path: '/student/training-path', icon: GraduationCap },
    ],
  },
  {
    label: 'Certificates',
    icon: Trophy,
    children: [
      { label: 'Request Certificate', path: '/student/request-certificate', icon: FileText },
      { label: 'Download Certificates', path: '/student/download-certificates', icon: Download },
    ],
  },
  {
    label: 'Community',
    icon: Users,
    children: [
      { label: 'Communities', path: '/student/communities', icon: Users },
      { label: 'Discuss & Forum', path: '/student/forum-discussion', icon: Mail },
      { label: 'Feedback', path: '/student/feedback', icon: FileText },
      { label: 'Mentors', path: '/student/mentors', icon: UserCog },
      { label: 'Community Coordinators', path: '/student/coordinators', icon: Users },
    ],
  },
];

export const tbbPageConfigs: ModuleConfig[] = [
  {
    slug: 'create-user',
    title: 'Create User',
    description: 'Provision new admin, trainer, mentor, and operations users for the Talent Base Builder workspace.',
    icon: Users,
    stats: [
      { label: 'Active users', value: '1,284' },
      { label: 'New users this week', value: '32' },
      { label: 'Pending approvals', value: '17', tone: 'accent' },
    ],
    actions: ['Create user', 'Update access', 'Delete user'],
    fields: [
      { label: 'Full name', type: 'text', placeholder: 'Enter user name' },
      { label: 'Email', type: 'text', placeholder: 'name@asapkerala.gov.in' },
      { label: 'Role', type: 'select', options: ['Admin', 'Trainer', 'Mentor', 'Coordinator'] },
      { label: 'Department', type: 'text', placeholder: 'Operations / Learning / Assessment' },
      { label: 'Status', type: 'toggle', helper: 'Enable immediately after creation' },
    ],
    columns: ['Name', 'Role', 'Department', 'Status'],
    rows: [
      ['Asha Menon', 'Admin', 'Operations', 'Active'],
      ['Fathima N', 'Coordinator', 'Community', 'Active'],
      ['Rahul Das', 'Mentor', 'IT-ITeS', 'Pending'],
    ],
  },
  {
    slug: 'upload-bulk-dashboard',
    title: 'Upload Bulk Dashboard',
    description: 'Import large user and learner datasets through spreadsheet uploads with validation summaries and retry support.',
    icon: FileSpreadsheet,
    stats: [
      { label: 'Max upload size', value: '20 MB' },
      { label: 'Rows in queue', value: '4,200' },
      { label: 'Failed rows', value: '18', tone: 'accent' },
    ],
    actions: ['Upload Excel', 'Download template', 'View import log'],
    fields: [
      {
        label: 'Student data file',
        type: 'file',
        helper: 'Accepted: .xlsx, .xls, .csv up to 20 MB',
      },
      {
        label: 'Template fields',
        type: 'textarea',
        placeholder: 'Name, Mobile Number, College / Institute, Course, Aadhaar Number',
      },
      { label: 'Auto-assign college group', type: 'toggle' },
    ],
    columns: ['Name', 'Mobile', 'College', 'Course', 'Aadhaar'],
    rows: [
      ['Athira K', '9895001001', 'CET Trivandrum', 'Data Analytics', 'XXXX-XXXX-2481'],
      ['Nikhil P', '9895001002', 'Model Engineering College', 'AI & ML', 'XXXX-XXXX-7502'],
      ['Sandra J', '9895001003', 'St. Teresa College', 'Medical Coding', 'XXXX-XXXX-1345'],
    ],
  },
  {
    slug: 'modified-user',
    title: 'Modified User',
    description: 'Review recent user edits, role changes, and account corrections before they go live across the system.',
    icon: UserCog,
    stats: [
      { label: 'Updated today', value: '46' },
      { label: 'Awaiting review', value: '9' },
      { label: 'Escalated edits', value: '2', tone: 'accent' },
    ],
    actions: ['Modify user', 'Review change', 'Revert profile'],
    fields: [
      { label: 'User ID', type: 'text', placeholder: 'USR-1044' },
      { label: 'Updated role', type: 'select', options: ['Admin', 'Trainer', 'Mentor', 'Coordinator'] },
      { label: 'Reason for modification', type: 'textarea', placeholder: 'Describe why this record was changed' },
      { label: 'Push instantly', type: 'toggle', helper: 'Enable to update the account without extra review' },
    ],
    columns: ['Name', 'Field changed', 'Updated by', 'Status'],
    rows: [
      ['Anandu P', 'Role to Trainer', 'Admin Desk', 'Pending'],
      ['Sneha R', 'Department', 'HR Ops', 'Approved'],
      ['Joel Mathew', 'Phone Number', 'Admin Desk', 'Reverted'],
    ],
  },
  {
    slug: 'create-course',
    title: 'Create Course',
    description: 'Configure course timeline, mentor, fee, redeem support, demo video, and 16:9 course image.',
    icon: GraduationCap,
    stats: [
      { label: 'Published courses', value: '156' },
      { label: 'Demo videos', value: '43' },
      { label: 'Redeem-enabled', value: '29' },
    ],
    actions: ['Create course', 'Update course', 'Archive course'],
    fields: [
      { label: 'Course timeline', type: 'text', placeholder: '12 weeks / 240 hours' },
      { label: 'Mentor name', type: 'text', placeholder: 'Lead trainer' },
      { label: 'Course fee', type: 'number', placeholder: '25000' },
      { label: 'Redeem option', type: 'toggle' },
      { label: 'Demo video', type: 'url', placeholder: 'https://...' },
      { label: 'Course image', type: 'file', helper: 'Use 16:9 cover image' },
    ],
    columns: ['Course', 'Mentor', 'Fee', 'Status'],
    rows: [
      ['Generative AI', 'Dr. Sreelekha', 'Rs. 18,000', 'Live'],
      ['Full Stack Java', 'Abin Jose', 'Rs. 22,500', 'Live'],
      ['Medical Coding', 'Aparna Ravi', 'Rs. 28,000', 'Draft'],
    ],
  },
  {
    slug: 'event-management',
    title: 'Event Management',
    description: 'Publish events with poster, topic, description, pricing, and public website visibility from the TBB admin panel.',
    icon: CalendarDays,
    stats: [
      { label: 'Events live', value: '17' },
      { label: 'Poster uploads', value: '24' },
      { label: 'Open registrations', value: '9', tone: 'accent' },
    ],
    actions: ['Create event', 'Update event', 'Delete event'],
    fields: [
      { label: 'Event topic', type: 'text', placeholder: 'Career Sprint Kerala 2026' },
      { label: 'Event description', type: 'textarea', placeholder: 'Public event summary for the website' },
      { label: 'Event price', type: 'text', placeholder: 'Free / Rs. 499' },
      { label: 'Event image', type: 'file', helper: 'Upload poster for the website event card' },
    ],
    columns: ['Topic', 'Date', 'Price', 'Status'],
    rows: [
      ['Career Sprint Kerala 2026', '26 Apr 2026', 'Free', 'Published'],
      ['AI Trainers Workshop', '02 May 2026', 'Rs. 499', 'Published'],
      ['District Skill Olympiad', '15 May 2026', 'Free', 'Scheduled'],
    ],
  },
  {
    slug: 'link-trainer-mentor',
    title: 'Link to Trainer / Mentor',
    description: 'Connect published courses with trainers and mentors so each batch is staffed and visible in one place.',
    icon: UserCog,
    stats: [
      { label: 'Linked trainers', value: '148' },
      { label: 'Mentor matches', value: '112' },
      { label: 'Unassigned batches', value: '6', tone: 'accent' },
    ],
    actions: ['Assign mentor', 'Assign trainer', 'Update mapping'],
    fields: [
      { label: 'Course', type: 'text', placeholder: 'Generative AI' },
      { label: 'Batch', type: 'text', placeholder: 'GAI-KLM-0426' },
      { label: 'Trainer', type: 'text', placeholder: 'Assigned trainer' },
      { label: 'Mentor', type: 'text', placeholder: 'Assigned mentor' },
    ],
    columns: ['Course', 'Batch', 'Trainer', 'Mentor'],
    rows: [
      ['Generative AI', 'GAI-KLM-0426', 'Anita P', 'Dr. Remya S'],
      ['Medical Coding', 'MED-TVM-0426', 'Basil George', 'Aparna Ravi'],
      ['Full Stack Java', 'FSJ-KKD-0526', 'Abin Jose', 'Joseph Mathew'],
    ],
  },
  {
    slug: 'publish-timetable',
    title: 'Publish Timetable',
    description: 'Create and publish batch-wise schedules for classes, labs, mentor hours, and assessment windows.',
    icon: CalendarDays,
    stats: [
      { label: 'Published batches', value: '64' },
      { label: 'Changes this week', value: '18' },
      { label: 'Pending timetable', value: '7', tone: 'accent' },
    ],
    actions: ['Publish timetable', 'Update slot', 'Notify learners'],
    fields: [
      { label: 'Batch', type: 'text', placeholder: 'GAI-KLM-0426' },
      { label: 'Date', type: 'date' },
      { label: 'Start time', type: 'time' },
      { label: 'End time', type: 'time' },
      { label: 'Module', type: 'text', placeholder: 'Prompt Engineering' },
    ],
    columns: ['Batch', 'Date', 'Slot', 'Status'],
    rows: [
      ['GAI-KLM-0426', '25 Apr 2026', '09:00 - 11:00', 'Published'],
      ['MED-TVM-0426', '26 Apr 2026', '13:00 - 15:00', 'Draft'],
      ['FSJ-KKD-0526', '27 Apr 2026', '10:00 - 12:00', 'Published'],
    ],
  },
  {
    slug: 'track-progress',
    title: 'Track Progress',
    description: 'Track every student against attendance, milestone completion, lab activity, and trainer remarks.',
    icon: FileBarChart2,
    stats: [
      { label: 'Students tracked', value: '2,148' },
      { label: 'At risk', value: '84', tone: 'accent' },
      { label: 'Avg completion', value: '78%' },
    ],
    actions: ['Open tracker', 'Update progress', 'Export learner sheet'],
    fields: [
      { label: 'Student ID', type: 'text', placeholder: 'STU-1099' },
      { label: 'Batch', type: 'text', placeholder: 'GAI-KLM-0426' },
      { label: 'Completion %', type: 'number', placeholder: '78' },
      { label: 'Trainer note', type: 'textarea', placeholder: 'Share any learner-specific update' },
    ],
    columns: ['Student', 'Batch', 'Completion', 'Status'],
    rows: [
      ['Athira K', 'GAI-KLM-0426', '92%', 'On track'],
      ['Nikhil P', 'MED-TVM-0426', '61%', 'Needs support'],
      ['Sandra J', 'FSJ-KKD-0526', '76%', 'On track'],
    ],
  },
  {
    slug: 'media-gallery',
    title: 'Media Gallery',
    description: 'Maintain course photos, event visuals, classroom recordings, and media assets for admin publishing.',
    icon: Video,
    stats: [
      { label: 'Assets live', value: '312' },
      { label: 'New uploads', value: '28' },
      { label: 'Pending moderation', value: '4', tone: 'accent' },
    ],
    actions: ['Upload media', 'Tag gallery', 'Archive asset'],
    fields: [
      { label: 'Media title', type: 'text', placeholder: 'Career Sprint 2026 album' },
      { label: 'Asset file', type: 'file', helper: 'Upload images, PDFs, or videos up to 50 MB' },
      { label: 'Category', type: 'select', options: ['Course', 'Event', 'Announcement', 'Batch'] },
      { label: 'Visibility', type: 'toggle', helper: 'Show the asset inside related admin or student views' },
    ],
    columns: ['Asset', 'Category', 'Size', 'Status'],
    rows: [
      ['AI Bootcamp Highlights', 'Event', '18 MB', 'Published'],
      ['Medical Coding Lab Photos', 'Course', '9 MB', 'Published'],
      ['Orientation Session Recording', 'Batch', '46 MB', 'Review'],
    ],
  },
  {
    slug: 'internal-assessment',
    title: 'Internal Assessment',
    description: 'Schedule and monitor internal assessments across batches with marks, attendance, and trainer validation.',
    icon: ScrollText,
    stats: [
      { label: 'Assessments live', value: '22' },
      { label: 'Completed', value: '14' },
      { label: 'Missed attempts', value: '19', tone: 'accent' },
    ],
    actions: ['Create internal test', 'Publish marks', 'Lock sheet'],
    fields: [
      { label: 'Assessment title', type: 'text', placeholder: 'Module 2 internal evaluation' },
      { label: 'Batch', type: 'text', placeholder: 'GAI-KLM-0426' },
      { label: 'Date', type: 'date' },
      { label: 'Max marks', type: 'number', placeholder: '50' },
    ],
    columns: ['Assessment', 'Batch', 'Date', 'Status'],
    rows: [
      ['Prompt Lab - I', 'GAI-KLM-0426', '29 Apr 2026', 'Published'],
      ['Coding Fundamentals - I', 'FSJ-KKD-0526', '02 May 2026', 'Draft'],
      ['Clinical Terminology - I', 'MED-TVM-0426', '05 May 2026', 'Closed'],
    ],
  },
  {
    slug: 'final-assessment',
    title: 'Final Assessment',
    description: 'Manage end-of-course assessments, examiner schedules, pass marks, and final publishing controls.',
    icon: ShieldCheck,
    stats: [
      { label: 'Finals scheduled', value: '18' },
      { label: 'Examiner mapped', value: '16' },
      { label: 'Result holds', value: '3', tone: 'accent' },
    ],
    actions: ['Schedule final', 'Assign examiner', 'Publish final result'],
    fields: [
      { label: 'Assessment title', type: 'text', placeholder: 'Final practicum - Generative AI' },
      { label: 'Batch', type: 'text', placeholder: 'GAI-KLM-0426' },
      { label: 'Date', type: 'date' },
      { label: 'Pass mark', type: 'number', placeholder: '60' },
    ],
    columns: ['Assessment', 'Batch', 'Examiner', 'Status'],
    rows: [
      ['Final practicum', 'GAI-KLM-0426', 'Dr. Meera K', 'Scheduled'],
      ['Coding viva', 'FSJ-KKD-0526', 'Arun Babu', 'Draft'],
      ['Terminology final', 'MED-TVM-0426', 'Roshni Das', 'Evaluated'],
    ],
  },
  {
    slug: 'batch-management',
    title: 'Batch Management',
    description: 'Create, assign, and monitor student batches with location, seat count, trainer availability, and lifecycle status.',
    icon: FolderKanban,
    stats: [
      { label: 'Active batches', value: '64' },
      { label: 'Students assigned', value: '2,148' },
      { label: 'Seats remaining', value: '193' },
    ],
    actions: ['Submit Batch', 'Assign students', 'Close batch'],
    fields: [
      { label: 'Batch code', type: 'text', placeholder: 'GAI-KLM-0426' },
      { label: 'Course', type: 'text', placeholder: 'Generative AI' },
      { label: 'Capacity', type: 'number', placeholder: '40' },
      { label: 'Location', type: 'text', placeholder: 'Kochi Skill Park' },
    ],
    columns: ['Batch', 'Course', 'Strength', 'Status'],
    rows: [
      ['GAI-KLM-0426', 'Generative AI', '38 / 40', 'Live'],
      ['MED-TVM-0426', 'Medical Coding', '32 / 35', 'Live'],
      ['FSJ-KKD-0526', 'Full Stack Java', '20 / 30', 'Filling'],
    ],
  },
  {
    slug: 'certificate-management',
    title: 'Certificate Management',
    description: 'Issue, verify, and track learner certificates with approval, serial number, and download status.',
    icon: Trophy,
    stats: [
      { label: 'Certificates issued', value: '1,842' },
      { label: 'Pending signatures', value: '26' },
      { label: 'Verification requests', value: '12' },
    ],
    actions: ['Create Certificate', 'Approve batch', 'Verify certificate'],
    fields: [
      { label: 'Certificate series', type: 'text', placeholder: 'CERT-2026-GAI' },
      { label: 'Batch', type: 'text', placeholder: 'GAI-KLM-0426' },
      { label: 'Issue date', type: 'date' },
      { label: 'Signatory lock', type: 'toggle', helper: 'Enable when certificates are ready for final issue' },
    ],
    columns: ['Batch', 'Issued', 'Pending', 'Status'],
    rows: [
      ['GAI-KLM-0426', '38', '2', 'Ready'],
      ['MED-TVM-0426', '30', '5', 'Review'],
      ['FSJ-KKD-0526', '0', '30', 'Pending'],
    ],
  },
  {
    slug: 'test-results',
    title: 'Test Results',
    description: 'Track how many tests were given by students, view performance trends, and publish academic summaries.',
    icon: FileBarChart2,
    stats: [
      { label: 'Tests completed', value: '4,926' },
      { label: 'Avg score', value: '74%' },
      { label: 'Retests due', value: '113', tone: 'accent' },
    ],
    actions: ['Create Test', 'Export test sheet', 'Open analytics'],
    fields: [
      { label: 'Batch', type: 'text', placeholder: 'GAI-KLM-0426' },
      { label: 'Assessment type', type: 'select', options: ['Internal', 'Final', 'Mock'] },
      { label: 'Tests conducted', type: 'number', placeholder: '4' },
      { label: 'Pass percentage', type: 'number', placeholder: '82' },
    ],
    columns: ['Batch', 'Tests', 'Average', 'Status'],
    rows: [
      ['GAI-KLM-0426', '4', '81%', 'Published'],
      ['MED-TVM-0426', '3', '72%', 'Review'],
      ['FSJ-KKD-0526', '2', '69%', 'Draft'],
    ],
  },
  {
    slug: 'placement-management',
    title: 'Placement Management',
    description: 'Create placement drives, track shortlisted learners, and follow recruitment status with employer notes.',
    icon: Briefcase,
    stats: [
      { label: 'Placement drives', value: '14' },
      { label: 'Shortlisted students', value: '263' },
      { label: 'Offer letters', value: '88' },
    ],
    actions: ['Add Placement', 'Update employer status', 'Close hiring cycle'],
    fields: [
      { label: 'Employer', type: 'text', placeholder: 'Employer name' },
      { label: 'Role', type: 'text', placeholder: 'Frontend developer trainee' },
      { label: 'Drive date', type: 'date' },
      { label: 'Location', type: 'text', placeholder: 'Kochi / Remote' },
    ],
    columns: ['Employer', 'Role', 'Applicants', 'Status'],
    rows: [
      ['Infosphere', 'Frontend Trainee', '84', 'Interviewing'],
      ['FinAxis', 'Data Operations Associate', '67', 'Open'],
      ['LifeCare', 'Medical Coding Associate', '42', 'Offer stage'],
    ],
  },
  {
    slug: 'internship-management',
    title: 'Internship Management',
    description: 'Coordinate internship openings, mentor allocation, stipend status, and offer follow-through for learners.',
    icon: Sparkles,
    stats: [
      { label: 'Internships live', value: '21' },
      { label: 'Students placed', value: '119' },
      { label: 'Stipend holds', value: '7', tone: 'accent' },
    ],
    actions: ['Add Internship', 'Map mentor', 'Close internship'],
    fields: [
      { label: 'Company', type: 'text', placeholder: 'Internship provider' },
      { label: 'Domain', type: 'text', placeholder: 'Data, Design, Coding' },
      { label: 'Duration', type: 'text', placeholder: '3 months' },
      { label: 'Stipend', type: 'text', placeholder: 'Rs. 8,000 / month' },
    ],
    columns: ['Company', 'Domain', 'Seats', 'Status'],
    rows: [
      ['CodeHarbor', 'Frontend', '24', 'Open'],
      ['MediCore', 'Medical Coding', '18', 'Onboarding'],
      ['DataNest', 'Analytics', '12', 'Completed'],
    ],
  },
  {
    slug: 'game-zone',
    title: 'Game Zone',
    description: 'Configure gamified activities, contests, leaderboards, and engagement challenges for learners.',
    icon: MonitorPlay,
    stats: [
      { label: 'Games active', value: '9' },
      { label: 'Players this week', value: '1,062' },
      { label: 'Leaderboard refresh', value: 'Live' },
    ],
    actions: ['Add Game', 'Publish leaderboard', 'Retire game'],
    fields: [
      { label: 'Game title', type: 'text', placeholder: 'Quiz Sprint Challenge' },
      { label: 'Category', type: 'select', options: ['Quiz', 'Puzzle', 'Leaderboard', 'Mission'] },
      { label: 'Start date', type: 'date' },
      { label: 'Reward enabled', type: 'toggle', helper: 'Enable if the game credits learner rewards' },
    ],
    columns: ['Game', 'Category', 'Players', 'Status'],
    rows: [
      ['Quiz Sprint Challenge', 'Quiz', '482', 'Live'],
      ['Campus Puzzle Week', 'Puzzle', '194', 'Scheduled'],
      ['Skill Race League', 'Leaderboard', '386', 'Live'],
    ],
  },
  {
    slug: 'virtual-reality',
    title: 'Virtual Reality',
    description: 'Coordinate immersive lab sessions, headset allocation, VR content packs, and usage windows.',
    icon: Video,
    stats: [
      { label: 'VR sessions', value: '12' },
      { label: 'Headsets available', value: '28' },
      { label: 'Maintenance due', value: '3', tone: 'accent' },
    ],
    actions: ['Schedule VR lab', 'Assign devices', 'Update content pack'],
    fields: [
      { label: 'Session title', type: 'text', placeholder: 'VR communication lab' },
      { label: 'Lab date', type: 'date' },
      { label: 'Device count', type: 'number', placeholder: '12' },
      { label: 'Content pack', type: 'text', placeholder: 'Public speaking simulation' },
    ],
    columns: ['Session', 'Devices', 'Coordinator', 'Status'],
    rows: [
      ['VR communication lab', '12', 'Anita P', 'Scheduled'],
      ['Industrial safety sim', '8', 'Basil George', 'Live'],
      ['Medical coding walk-through', '10', 'Rema Nair', 'Draft'],
    ],
  },
  {
    slug: 'skill-coin',
    title: 'Skill Coin',
    description: 'Reward activity, track coin transactions, and manage balances inside the skill wallet experience.',
    icon: Coins,
    stats: [
      { label: 'Coins issued', value: '98,400' },
      { label: 'Coins redeemed', value: '31,020' },
      { label: 'Top earning source', value: 'Quiz zone' },
    ],
    actions: ['Credit skill coin', 'Adjust wallet', 'View transactions'],
    fields: [
      { label: 'Student ID', type: 'text', placeholder: 'STU-1001' },
      { label: 'Skill coins', type: 'number', placeholder: '120' },
      { label: 'Reason', type: 'select', options: ['Assessment', 'Attendance', 'Game Zone', 'Referral'] },
      { label: 'Date', type: 'date' },
    ],
    columns: ['Student', 'Earned', 'Spent', 'Source'],
    rows: [
      ['STU-1001', '80', '20', 'Game Zone'],
      ['STU-1023', '40', '10', 'Assessment'],
      ['STU-1104', '120', '0', 'Referral'],
    ],
  },
  {
    slug: 'subscription-management',
    title: 'Subscription Management',
    description: 'Manage recurring wallet-linked subscriptions, payment windows, auto-renew, and access durations.',
    icon: Receipt,
    stats: [
      { label: 'Active subscriptions', value: '2,013' },
      { label: 'Auto-renew enabled', value: '71%' },
      { label: 'Revenue', value: 'Rs. 14.8L' },
    ],
    actions: ['Create plan', 'Update plan', 'Stop auto-renew'],
    fields: [
      { label: 'Subscription ID', type: 'text', placeholder: 'SUB-1001' },
      { label: 'Plan name', type: 'text', placeholder: 'Skill Wallet Premium' },
      { label: 'User ID', type: 'text', placeholder: 'STU-1001' },
      { label: 'Start date', type: 'date' },
      { label: 'End date', type: 'date' },
      { label: 'Payment status', type: 'select', options: ['Paid', 'Pending', 'Failed'] },
    ],
    columns: ['Plan', 'User', 'End date', 'Payment'],
    rows: [
      ['Monthly Pro', 'STU-1001', '28 Apr 2026', 'Paid'],
      ['Annual Gold', 'STU-1034', '17 Dec 2026', 'Paid'],
      ['Monthly Starter', 'STU-1088', '02 May 2026', 'Pending'],
    ],
  },
  {
    slug: 'skill-card',
    title: 'Skill Card',
    description: 'Create learner-facing skill cards that summarize verified competencies, achievements, and learning status.',
    icon: Gift,
    stats: [
      { label: 'Cards issued', value: '1,108' },
      { label: 'Updated today', value: '42' },
      { label: 'Awaiting sync', value: '11', tone: 'accent' },
    ],
    actions: ['Create skill card', 'Update competencies', 'Share card'],
    fields: [
      { label: 'Student ID', type: 'text', placeholder: 'STU-1001' },
      { label: 'Primary skill', type: 'text', placeholder: 'Generative AI' },
      { label: 'Badge level', type: 'select', options: ['Foundation', 'Intermediate', 'Advanced'] },
      { label: 'Verified by mentor', type: 'toggle', helper: 'Enable once mentor validation is complete' },
    ],
    columns: ['Student', 'Primary skill', 'Level', 'Status'],
    rows: [
      ['Athira K', 'Generative AI', 'Advanced', 'Published'],
      ['Nikhil P', 'Medical Coding', 'Intermediate', 'Review'],
      ['Sandra J', 'Java Development', 'Foundation', 'Draft'],
    ],
  },
  {
    slug: 'skill-passport',
    title: 'Skill Passport',
    description: 'Track learner journey records across courses, achievements, internships, and employability milestones.',
    icon: ShieldCheck,
    stats: [
      { label: 'Passports active', value: '2,046' },
      { label: 'Journey events synced', value: '8,912' },
      { label: 'Verification holds', value: '14', tone: 'accent' },
    ],
    actions: ['Create passport', 'Sync milestones', 'Verify travel history'],
    fields: [
      { label: 'Student ID', type: 'text', placeholder: 'STU-1001' },
      { label: 'Course milestone', type: 'text', placeholder: 'Completed Module 3' },
      { label: 'Achievement date', type: 'date' },
      { label: 'Verified', type: 'toggle', helper: 'Enable after admin validation of the milestone' },
    ],
    columns: ['Student', 'Milestones', 'Last update', 'Status'],
    rows: [
      ['Athira K', '12', '23 Apr 2026', 'Synced'],
      ['Nikhil P', '9', '22 Apr 2026', 'Review'],
      ['Sandra J', '7', '21 Apr 2026', 'Draft'],
    ],
  },
  {
    slug: 'inter-office-communication',
    title: 'Inter Office Communication',
    description: 'Handle circulars, internal notes, task follow-ups, and team-wide updates across departments.',
    icon: Mail,
    stats: [
      { label: 'Messages today', value: '184' },
      { label: 'Unread by team', value: '27' },
      { label: 'Escalations', value: '5', tone: 'accent' },
    ],
    actions: ['Create message', 'Pin circular', 'Escalate thread'],
    fields: [
      { label: 'Department', type: 'text', placeholder: 'Learning Management' },
      { label: 'Subject', type: 'text', placeholder: 'Batch timetable correction' },
      { label: 'Message', type: 'textarea', placeholder: 'Write the internal communication here' },
      { label: 'Priority', type: 'select', options: ['Normal', 'High', 'Urgent'] },
    ],
    columns: ['Subject', 'Department', 'Priority', 'Status'],
    rows: [
      ['Batch timetable correction', 'Learning', 'High', 'Open'],
      ['Final assessment sign-off', 'Assessment', 'Urgent', 'Escalated'],
      ['Skill wallet sync note', 'Technology', 'Normal', 'Read'],
    ],
  },
  {
    slug: 'reports',
    title: 'Reports Module',
    description: 'Mobilisation, enrolment, fee payment, and subscription reporting with leadership-ready views.',
    icon: FileBarChart2,
    stats: [
      { label: 'Dashboards', value: '4 key reports' },
      { label: 'Last refresh', value: 'Today 10:30' },
      { label: 'Export formats', value: 'PDF / XLSX' },
    ],
    actions: ['Export PDF', 'Export Excel', 'Share report'],
    fields: [],
    columns: [],
    rows: [],
  },
];

export function getTbbPageConfig(slug: string) {
  const config = tbbPageConfigs.find((page) => page.slug === slug);

  if (!config) {
    throw new Error(`Unknown TBB page config: ${slug}`);
  }

  return config;
}

export const studentPageConfigs = [
  'my-profile',
  'my-courses',
  'course-timeline',
  'test-management',
  'result-management',
  'gamification',
  'coin-management',
  'redeem-coins',
  'vibes-store',
  'forum-discussion',
  'doubt-session',
  'resume-builder',
  'ai-chatbot',
];
