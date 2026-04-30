// Enhanced mock data with realistic ASAP Kerala institutional content
// Expanded for content writer polish: more records, varied data, official tone

export const portalStats = {
  public: [
    { label: 'Students trained since inception', value: '2,74,449+' },
    { label: 'Active courses', value: '156' },
    { label: 'Community Skill Parks operational', value: '16' },
    { label: 'Skill sectors covered', value: '19' },
  ],
  tbb: [
    { label: 'Daily new registrations', value: '127' },
    { label: 'Course enrolments (week)', value: '847' },
    { label: 'Live events from TBB', value: '17' },
    { label: 'Active hiring ads', value: '23' },
  ],
};

export const featuredCourses = [
  { title: 'Generative AI & Prompt Engineering (NCVET)', mode: 'Blended', duration: '150 hours', sector: 'IT-ITeS', status: 'Open - Priority Sector' },
  { title: 'Full Stack Development with MERN (QP)', mode: 'Online', duration: '540 hours', sector: 'IT-ITeS', status: 'Batch Full - Waitlist' },
  { title: 'Medical Coding & Billing Analyst (NSQF)', mode: 'Online', duration: '256 hours', sector: 'Healthcare', status: 'Open - High Demand' },
  { title: 'Digital Marketing Executive (QP)', mode: 'Blended', duration: '120 hours', sector: 'Media', status: 'Seats Limited' },
  { title: 'Data Analytics Associate', mode: 'Online', duration: '200 hours', sector: 'BFSI', status: 'Open' },
];

export const tbbAnnouncements = [
  'District-wise skill mobilisation drive Q2 report due EOD 25 April 2026 for Board review.',
  '20 MB bulk student import log shows 4 failed Aadhaar validations - manual review required.',
  'Event Management: Career Sprint 2026 registration crossed 500; notify hiring partners.',
  'Campaign Management: Billboard ROI at 28% - extend digital allocation.',
];

export const studentEvents = [
  { title: 'Career Sprint Kerala 2026', date: '26 Apr - 28 Apr 2026', status: 'Register Now - Free Pass' },
  { title: 'TechMinds Campus Hiring Bootcamp', date: '29 Apr 2026, 10AM', status: 'Pass Issued | Webex Link Sent' },
  { title: 'Design Thinking Workshop with ASAP Mentors', date: '03 May 2026', status: '20 Seats Left | TBB Priority' },
  { title: 'Placement Prep Clinic (Mock Interviews)', date: 'Tomorrow, 4PM', status: 'High Priority | Register' },
];

export const studentNotifications = [
  'React Frontend Engineering live class in 2 hours (Webex join link refreshed).',
  '3 new hiring ads match your profile (Medical Coding + Data Analyst roles).',
  'Coin redemption successful: 10 coins deducted for Rs. 10 course fee waiver.',
  'Course timeline update: 74% progress on React module - test unlocked.',
  'TBB Event pass issued for Campus Hiring Bootcamp - check profile.',
];

export const enrolledCourses = [
  {
    title: 'React Frontend Engineering (NSQF Level 5)',
    mentor: 'Anu Thomas, ASAP Master Trainer',
    progress: 74,
    nextClass: 'Today, 6:00 PM | Webex',
    mode: 'Live + Recorded | Coin Redeem Eligible',
  },
  {
    title: 'Data Analytics Essentials (QP Aligned)',
    mentor: 'Basil George, Industry Expert',
    progress: 58,
    nextClass: 'Tomorrow, 10:30 AM | Webex',
    mode: 'Recorded Priority | Test Due',
  },
  {
    title: 'Medical Coding Foundation',
    mentor: 'Rema Nair, Certified Trainer',
    progress: 92,
    nextClass: '04 May, 2PM',
    mode: 'Live Only | Placement Linked',
  },
];

export const courseTimeline = [
  { label: 'Week 1: Foundations', value: 100 },
  { label: 'Week 2: Components', value: 92 },
  { label: 'Week 3: State Management', value: 88 },
  { label: 'Week 4: Routing', value: 74 },
  { label: 'Week 5: Advanced Hooks', value: 66 },
  { label: 'Week 6: Testing & Deploy', value: 58 },
  { label: 'Week 7: Capstone', value: 45 },
  { label: 'Week 8: Placement Prep', value: 30 },
];

export const testsBySubject = [
  {
    course: 'React Frontend Engineering',
    subjects: [
      { name: 'HTML/CSS Foundations', tests: ['Responsive Design Quiz (30 min)', 'Flexbox/Grid Mastery (45 min)', 'Accessibility Test (20 min)'] },
      { name: 'React Core', tests: ['Hooks & Effects (40 min)', 'Component Patterns (50 min)', 'React Router Challenge (35 min)'] },
      { name: 'Advanced React', tests: ['Context API Pro (45 min)', 'Custom Hooks (30 min)', 'Performance Opt (25 min)'] },
    ],
  },
  {
    course: 'Data Analytics Essentials',
    subjects: [
      { name: 'Excel Mastery', tests: ['Advanced Formulas (30 min)', 'PivotTables & Charts (40 min)', 'Dashboard Build (60 min)'] },
      { name: 'SQL Fundamentals', tests: ['Queries & Joins (35 min)', 'Aggregations & Groups (30 min)', 'Subqueries Case (40 min)'] },
      { name: 'Data Viz', tests: ['Tableau Intro (45 min)', 'PowerBI Basics (50 min)', 'Reporting Challenge (55 min)'] },
    ],
  },
];

export const testResults = [
  { title: 'Hooks & Effects Mastery', score: '92/100', rank: '#7 of 156', status: 'Excellent | Cert Issued', date: '22 Apr' },
  { title: 'React Router Challenge', score: '85/100', rank: '#14 of 156', status: 'Passed | Coins +12', date: '20 Apr' },
  { title: 'PivotTables & Charts', score: '78/100', rank: '#22 of 89', status: 'Passed', date: '18 Apr' },
  { title: 'Queries & Joins', score: '88/100', rank: '#9 of 204', status: 'Excellent | Leaderboard Jump', date: '15 Apr' },
];

export const leaderboard = [
  { name: 'Athira K (CET)', points: 1245, rank: 1 },
  { name: 'Nikhil P (MEC)', points: 1187, rank: 2 },
  { name: 'You (Your College)', points: 1123, rank: 3 },
  { name: 'Sandra J (STC)', points: 1098, rank: 4 },
  { name: 'Rahul Das (GEC)', points: 1056, rank: 5 },
];

export const gameCards = [
  { title: 'Chess Arena Challenge', reward: '+15 coins', note: 'Multiplayer strategic matches with daily streaks. Kerala Chess Champion board available.' },
  { title: 'Sudoku Skill Sprint', reward: '+10 coins', note: 'Timed puzzles with bonus for under 5 min. Track weekly PB.' },
  { title: 'Coding Quest Pro', reward: '+20 coins', note: 'LeetCode-style logic + React problems. Placement prep difficulty.' },
];

export const coinTransactions = [
  { date: '23 Apr 2026', activity: 'Coding Quest #45 Solved', type: 'Earn', coins: '+20', balance: 145 },
  { date: '22 Apr 2026', activity: 'Redeem Rs.10 course waiver', type: 'Redeem', coins: '-10', balance: 125 },
  { date: '21 Apr 2026', activity: '7-day login streak', type: 'Earn', coins: '+7', balance: 135 },
  { date: '20 Apr 2026', activity: 'Chess Win Streak x3', type: 'Earn', coins: '+18', balance: 128 },
  { date: '19 Apr 2026', activity: 'Sudoku PB Bonus', type: 'Earn', coins: '+12', balance: 110 },
];

export const rewards = [
  { title: 'Course Fee Waiver (Rs.10)', cost: 10, detail: 'Direct deduction. 10 coins = Rs.10 value.' },
  { title: 'Premium Webinar Pass', cost: 25, detail: 'Exclusive TBB mentor sessions + recording access.' },
  { title: 'ASAP Kerala Merch Kit', cost: 50, detail: 'Notebook, pen, sticker set + skill park day pass.' },
  { title: 'Placement Booster Pack', cost: 100, detail: 'Resume review + mock interview slot.' },
];



export const forumThreads = [
  { title: 'React projects for TechMinds placement drive?', filter: 'React Frontend', replies: 28, activity: 'Hot • 2h ago', college: 'All' },
  { title: 'CET students - Medical Coding batchmates?', filter: 'Medical Coding', replies: 15, activity: 'Active • Today', college: 'CET' },
  { title: 'Best way to redeem skill coins effectively?', filter: 'General', replies: 42, activity: 'Very Hot', college: 'All' },
  { title: 'SQL doubts for Data Analytics test', filter: 'Data Analytics', replies: 9, activity: 'New', college: 'MEC' },
];

export const doubtRequests = [
  { topic: 'React Context vs Redux confusion', mentor: 'Anu Thomas (Assigned)', priority: 'High | Reply in 2h', status: 'Open' },
  { topic: 'SQL window functions practice links?', mentor: 'Basil George', priority: 'Medium | Replied', status: 'Resolved' },
  { topic: 'Webex class not loading on mobile?', mentor: 'TBB Support (Escalated)', priority: 'Urgent', status: 'Pending' },
];

export const chatbotMessages = [
  { role: 'assistant', text: 'Hello! Skillo Base AI here from ASAP Kerala TBB. Ask about your courses, TBB events, skill coins (10 coins=Rs.10), tests, or placements.' },
  { role: 'user', text: 'Show my next event pass?' },
  { role: 'assistant', text: 'Campus Hiring Bootcamp pass issued. Webex link: webex.com/asap-bootcamp-2904. Attendance tracked automatically.' },
];

// ===== ENHANCED ASSIGNMENTS =====
export const assignmentList = [
  { id: 'A1', title: 'React Dashboard UI Assignment', course: 'React Frontend Engineering (NSQF Level 5)', due: '26 Apr 2026', status: 'Pending', description: 'Build a responsive admin dashboard with React, Tailwind, and Recharts. Include sidebar, KPI cards, and data table.', maxMarks: 100 },
  { id: 'A2', title: 'SQL Joins Case Study', course: 'Data Analytics Essentials (QP Aligned)', due: '28 Apr 2026', status: 'In progress', description: 'Analyze the e-commerce dataset and write optimized JOIN queries with aggregation.', maxMarks: 100 },
  { id: 'A3', title: 'Presentation Rehearsal Upload', course: 'Professional Communication', due: '30 Apr 2026', status: 'Not started', description: 'Record a 5-minute technical presentation and upload MP4. Use ASAP Kerala slide template.', maxMarks: 50 },
  { id: 'A4', title: 'Tableau Sales Dashboard', course: 'Data Analytics Essentials (QP Aligned)', due: '02 May 2026', status: 'Pending', description: 'Create an interactive Tableau dashboard with filters, drill-down, and export options.', maxMarks: 100 },
  { id: 'A5', title: 'React Router Navigation Challenge', course: 'React Frontend Engineering (NSQF Level 5)', due: '04 May 2026', status: 'Not started', description: 'Implement nested routing, protected routes, and lazy loading in a multi-page React app.', maxMarks: 100 },
];

export const assignmentDoubts = [
  { id: 'D1', assignmentId: 'A1', assignmentTitle: 'React Dashboard UI Assignment', question: 'Can we use third-party chart libraries like Recharts?', priority: 'Medium', status: 'Resolved', reply: 'Yes, Recharts and Chart.js are both permitted. Ensure responsive behaviour.', raisedOn: '22 Apr 2026' },
  { id: 'D2', assignmentId: 'A2', assignmentTitle: 'SQL Joins Case Study', question: 'Should we use subqueries or CTEs for the advanced section?', priority: 'High', status: 'Open', reply: '', raisedOn: '23 Apr 2026' },
  { id: 'D3', assignmentId: 'A3', assignmentTitle: 'Presentation Rehearsal Upload', question: 'Is there a time limit for the video upload?', priority: 'Low', status: 'Resolved', reply: 'Maximum 5 minutes. Use ASAP Kerala branded template.', raisedOn: '21 Apr 2026' },
];

// ===== ENHANCED MCQ TESTS =====
export const mcqTests = [
  {
    course: 'React Frontend Engineering',
    subject: 'HTML/CSS Foundations',
    testName: 'Responsive Design Quiz',
    duration: 30,
    questions: [
      { id: 'q1', text: 'Which CSS property controls the stacking order of elements?', options: ['z-index', 'position', 'display', 'float'], correct: 0, explanation: 'z-index specifies the stack order of positioned elements.' },
      { id: 'q2', text: 'Which unit is relative to the font-size of the root element?', options: ['em', 'rem', 'px', 'vh'], correct: 1, explanation: 'rem stands for root em and is relative to the root font-size.' },
      { id: 'q3', text: 'What does the viewport meta tag do?', options: ['Sets page title', 'Controls layout on mobile browsers', 'Links CSS files', 'Enables JavaScript'], correct: 1, explanation: 'The viewport meta tag controls page dimensions and scaling on mobile devices.' },
      { id: 'q4', text: 'Which CSS Flexbox property aligns items along the main axis?', options: ['align-items', 'justify-content', 'flex-direction', 'flex-wrap'], correct: 1, explanation: 'justify-content aligns flex items along the main axis.' },
      { id: 'q5', text: 'Which HTML5 tag is used for navigation links?', options: ['<header>', '<nav>', '<section>', '<aside>'], correct: 1, explanation: '<nav> is specifically intended for major navigation blocks.' },
    ],
  },
  {
    course: 'React Frontend Engineering',
    subject: 'HTML/CSS Foundations',
    testName: 'Flexbox/Grid Mastery',
    duration: 45,
    questions: [
      { id: 'q1', text: 'Which value of display creates a grid container?', options: ['flex', 'grid', 'block', 'inline'], correct: 1, explanation: 'display: grid creates a grid formatting context.' },
      { id: 'q2', text: 'What is the default flex-direction?', options: ['row', 'column', 'row-reverse', 'column-reverse'], correct: 0, explanation: 'The default flex-direction is row (left to right).' },
      { id: 'q3', text: 'Which property defines the size of grid rows?', options: ['grid-template-columns', 'grid-template-rows', 'grid-gap', 'grid-auto-flow'], correct: 1, explanation: 'grid-template-rows defines the line names and track sizing functions of the grid rows.' },
      { id: 'q4', text: 'Which CSS function repeats a track list?', options: ['repeat()', 'minmax()', 'fit-content()', 'clamp()'], correct: 0, explanation: 'repeat() represents a repeated fragment of the track list.' },
      { id: 'q5', text: 'What does align-items: stretch do in Flexbox?', options: ['Centers items', 'Stretches items to fill container', 'Aligns to baseline', 'Aligns to start'], correct: 1, explanation: 'stretch makes flex items fill the container cross size.' },
    ],
  },
  {
    course: 'React Frontend Engineering',
    subject: 'HTML/CSS Foundations',
    testName: 'Accessibility Test',
    duration: 20,
    questions: [
      { id: 'q1', text: 'Which attribute improves image accessibility?', options: ['src', 'alt', 'title', 'href'], correct: 1, explanation: 'alt provides alternative text for images when they cannot be displayed.' },
      { id: 'q2', text: 'What is the minimum contrast ratio for normal text under WCAG AA?', options: ['2:1', '3:1', '4.5:1', '7:1'], correct: 2, explanation: 'WCAG AA requires a contrast ratio of at least 4.5:1 for normal text.' },
      { id: 'q3', text: 'Which HTML element is most semantic for a page header?', options: ['<div class="header">', '<header>', '<section>', '<h1>'], correct: 1, explanation: '<header> is the semantic HTML5 element for introductory content.' },
      { id: 'q4', text: 'Which ARIA attribute indicates an element is expanded?', options: ['aria-hidden', 'aria-expanded', 'aria-checked', 'aria-pressed'], correct: 1, explanation: 'aria-expanded indicates whether a control is expanded or collapsed.' },
      { id: 'q5', text: 'Which keyboard key is standard for activating a button?', options: ['Tab', 'Enter / Space', 'Escape', 'Arrow keys'], correct: 1, explanation: 'Enter and Space are the standard keys for activating buttons.' },
    ],
  },
  {
    course: 'React Frontend Engineering',
    subject: 'React Core',
    testName: 'Hooks & Effects',
    duration: 40,
    questions: [
      { id: 'q1', text: 'Which hook is used for side effects in functional components?', options: ['useState', 'useEffect', 'useContext', 'useReducer'], correct: 1, explanation: 'useEffect is designed for side effects like data fetching and DOM mutations.' },
      { id: 'q2', text: 'What is the correct way to update state based on previous state?', options: ['setCount(count + 1)', 'setCount((prev) => prev + 1)', 'count++', 'count = count + 1'], correct: 1, explanation: 'Using the functional updater form guarantees access to the latest state.' },
      { id: 'q3', text: 'Which dependency array runs useEffect only once on mount?', options: ['[value]', '[]', 'No array', '[value, setValue]'], correct: 1, explanation: 'An empty dependency array [] means the effect runs once after the initial render.' },
      { id: 'q4', text: 'What does useMemo do?', options: ['Memoizes a function', 'Memoizes a value', 'Creates a ref', 'Manages state'], correct: 1, explanation: 'useMemo returns a memoized value that only recalculates when dependencies change.' },
      { id: 'q5', text: 'Which hook is best for complex state logic?', options: ['useState', 'useReducer', 'useEffect', 'useRef'], correct: 1, explanation: 'useReducer is preferred when state logic involves multiple sub-values or complex transitions.' },
    ],
  },
  {
    course: 'React Frontend Engineering',
    subject: 'React Core',
    testName: 'Component Patterns',
    duration: 50,
    questions: [
      { id: 'q1', text: 'What pattern shares state between components via a common parent?', options: ['Render props', 'Lifting state up', 'Compound components', 'Higher-order components'], correct: 1, explanation: 'Lifting state up moves shared state to the closest common ancestor.' },
      { id: 'q2', text: 'Which pattern passes a function to a component to control what it renders?', options: ['HOC', 'Render props', 'Context', 'Controlled component'], correct: 1, explanation: 'Render props is a technique for sharing code between components using a prop whose value is a function.' },
      { id: 'q3', text: 'What is a controlled component?', options: ['Component with its own state', 'Component whose value is controlled by React state', 'Component using refs', 'Component with no props'], correct: 1, explanation: 'In a controlled component, form data is handled by React state.' },
      { id: 'q4', text: 'Which React feature avoids prop drilling?', options: ['useState', 'Context API', 'useEffect', 'useRef'], correct: 1, explanation: 'Context API provides a way to pass data through the component tree without prop drilling.' },
      { id: 'q5', text: 'What is the purpose of React.memo?', options: ['Memoize hooks', 'Memoize components to prevent unnecessary re-renders', 'Create refs', 'Manage global state'], correct: 1, explanation: 'React.memo is a higher-order component that memoizes a component to skip re-rendering if props are unchanged.' },
    ],
  },
  {
    course: 'React Frontend Engineering',
    subject: 'React Core',
    testName: 'React Router Challenge',
    duration: 35,
    questions: [
      { id: 'q1', text: 'Which component is used to define a route in React Router v6?', options: ['<Route>', '<Router>', '<Switch>', '<Routes>'], correct: 0, explanation: '<Route> defines a mapping between a URL path and a component.' },
      { id: 'q2', text: 'Which hook returns the current URL parameters?', options: ['useNavigate', 'useParams', 'useLocation', 'useSearchParams'], correct: 1, explanation: 'useParams returns an object of key/value pairs of URL parameters.' },
      { id: 'q3', text: 'How do you programmatically navigate in React Router v6?', options: ['history.push()', 'useNavigate()', 'window.location', 'redirect()'], correct: 1, explanation: 'useNavigate returns a function that can be used to navigate programmatically.' },
      { id: 'q4', text: 'Which element wraps multiple routes in v6?', options: ['<Switch>', '<Routes>', '<Router>', '<BrowserRouter>'], correct: 1, explanation: '<Routes> replaced <Switch> in React Router v6 and renders the first matching <Route>.' },
      { id: 'q5', text: 'What does the Outlet component do?', options: ['Redirects users', 'Renders child route elements', 'Handles errors', 'Fetches data'], correct: 1, explanation: '<Outlet> renders the child route element, useful in nested route layouts.' },
    ],
  },
  {
    course: 'Data Analytics Essentials',
    subject: 'Excel Mastery',
    testName: 'Advanced Formulas',
    duration: 30,
    questions: [
      { id: 'q1', text: 'Which function looks up a value in a table by row?', options: ['VLOOKUP', 'HLOOKUP', 'INDEX', 'MATCH'], correct: 0, explanation: 'VLOOKUP searches for a value in the first column of a table and returns a value in the same row.' },
      { id: 'q2', text: 'Which function counts cells that meet a condition?', options: ['COUNT', 'COUNTA', 'COUNTIF', 'SUMIF'], correct: 2, explanation: 'COUNTIF counts the number of cells that meet a specified criterion.' },
      { id: 'q3', text: 'What does the IFERROR function do?', options: ['Checks for errors', 'Returns a custom value if an error exists', 'Throws an error', 'Logs errors'], correct: 1, explanation: 'IFERROR returns a specified value if a formula evaluates to an error; otherwise returns the formula result.' },
      { id: 'q4', text: 'Which function extracts characters from the middle of a string?', options: ['LEFT', 'RIGHT', 'MID', 'TRIM'], correct: 2, explanation: 'MID returns a specific number of characters from a text string starting at a specified position.' },
      { id: 'q5', text: 'What is the purpose of the CONCATENATE function?', options: ['Split text', 'Join text strings', 'Format numbers', 'Trim spaces'], correct: 1, explanation: 'CONCATENATE joins two or more text strings into one string.' },
    ],
  },
  {
    course: 'Data Analytics Essentials',
    subject: 'Excel Mastery',
    testName: 'PivotTables & Charts',
    duration: 40,
    questions: [
      { id: 'q1', text: 'Where are PivotTable fields placed to summarize values?', options: ['Rows', 'Columns', 'Values', 'Filters'], correct: 2, explanation: 'The Values area is where fields are aggregated (sum, count, average, etc.).' },
      { id: 'q2', text: 'Which chart type is best for showing trends over time?', options: ['Pie chart', 'Bar chart', 'Line chart', 'Doughnut chart'], correct: 2, explanation: 'Line charts are ideal for displaying continuous data and trends over time.' },
      { id: 'q3', text: 'What is a slicer in Excel?', options: ['A type of chart', 'A visual filter for PivotTables', 'A formula tool', 'A formatting option'], correct: 1, explanation: 'Slicers provide buttons that you can click to filter tables or PivotTables.' },
      { id: 'q4', text: 'Which aggregation is default for numeric fields in PivotTable Values?', options: ['Average', 'Count', 'Sum', 'Max'], correct: 2, explanation: 'Sum is the default aggregation for numeric fields in PivotTable Values.' },
      { id: 'q5', text: 'Which feature updates a chart when source data changes?', options: ['Manual refresh', 'Dynamic chart', 'Linked chart', 'All charts update automatically'], correct: 3, explanation: 'Charts in Excel automatically update when the source data changes.' },
    ],
  },
  {
    course: 'Data Analytics Essentials',
    subject: 'Excel Mastery',
    testName: 'Dashboard Build',
    duration: 60,
    questions: [
      { id: 'q1', text: 'Which Excel feature links cells across worksheets?', options: ['Named ranges', '3D references', 'External links', 'All of the above'], correct: 3, explanation: 'All listed features can be used to link or reference cells across worksheets.' },
      { id: 'q2', text: 'What is a sparkline?', options: ['A small chart in a cell', 'A type of slicer', 'A macro', 'A data validation rule'], correct: 0, explanation: 'Sparklines are tiny charts in a worksheet cell that give a visual representation of data.' },
      { id: 'q3', text: 'Which function returns the current date?', options: ['NOW()', 'TODAY()', 'DATE()', 'CURRENT()'], correct: 1, explanation: 'TODAY() returns the current date without the time.' },
      { id: 'q4', text: 'Which tool creates a dropdown list in a cell?', options: ['Conditional formatting', 'Data validation', 'Filter', 'Sort'], correct: 1, explanation: 'Data validation can restrict input to a list of values, creating a dropdown.' },
      { id: 'q5', text: 'What does the Freeze Panes feature do?', options: ['Locks cells from editing', 'Keeps rows/columns visible while scrolling', 'Hides rows', 'Protects the sheet'], correct: 1, explanation: 'Freeze Panes keeps specific rows or columns visible while you scroll through the rest of the worksheet.' },
    ],
  },
];

export const storeProducts = [
  { id: 'P1', name: 'Prompt Engineering Masterclass', category: 'IT-ITeS', price: 12000, redeemCoins: 120, rating: 4.7, reviews: 124, stock: 45, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=AI+Masterclass' },
  { id: 'P2', name: 'Medical Coding Advanced', category: 'Healthcare', price: 22000, redeemCoins: 200, rating: 4.5, reviews: 89, stock: 32, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=Medical+Coding' },
  { id: 'P3', name: 'Digital Marketing Growth Kit', category: 'Media', price: 9500, redeemCoins: 80, rating: 4.3, reviews: 210, stock: 18, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=Marketing+Kit' },
  { id: 'P4', name: 'Data Science Foundations', category: 'BFSI', price: 18000, redeemCoins: 150, rating: 4.6, reviews: 156, stock: 27, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=Data+Science' },
  { id: 'P5', name: 'Full Stack MERN Bootcamp', category: 'IT-ITeS', price: 25000, redeemCoins: 220, rating: 4.8, reviews: 312, stock: 50, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=MERN+Bootcamp' },
  { id: 'P6', name: 'Cloud Computing with AWS', category: 'IT-ITeS', price: 16000, redeemCoins: 140, rating: 4.4, reviews: 98, stock: 40, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=AWS+Cloud' },
  { id: 'P7', name: 'Cybersecurity Fundamentals', category: 'IT-ITeS', price: 14000, redeemCoins: 120, rating: 4.5, reviews: 76, stock: 35, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=Cybersecurity' },
  { id: 'P8', name: 'UI/UX Design Professional', category: 'Media', price: 11000, redeemCoins: 95, rating: 4.6, reviews: 145, stock: 22, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=UI+UX+Design' },
  { id: 'P9', name: 'Python for Data Analysis', category: 'BFSI', price: 8500, redeemCoins: 70, rating: 4.7, reviews: 267, stock: 60, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=Python+Data' },
  { id: 'P10', name: 'Android App Development', category: 'IT-ITeS', price: 13000, redeemCoins: 110, rating: 4.2, reviews: 134, stock: 28, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=Android+Dev' },
  { id: 'P11', name: 'Blockchain Basics', category: 'IT-ITeS', price: 15000, redeemCoins: 130, rating: 4.1, reviews: 67, stock: 30, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=Blockchain' },
  { id: 'P12', name: 'Healthcare Administration', category: 'Healthcare', price: 12000, redeemCoins: 100, rating: 4.3, reviews: 45, stock: 20, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=Healthcare+Admin' },
  { id: 'P13', name: 'Financial Modeling Excel', category: 'BFSI', price: 9000, redeemCoins: 75, rating: 4.5, reviews: 189, stock: 55, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=Financial+Modeling' },
  { id: 'P14', name: 'Video Editing Pro', category: 'Media', price: 8000, redeemCoins: 65, rating: 4.4, reviews: 112, stock: 25, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=Video+Editing' },
  { id: 'P15', name: 'Machine Learning A-Z', category: 'IT-ITeS', price: 20000, redeemCoins: 180, rating: 4.8, reviews: 298, stock: 42, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=ML+A-Z' },
  { id: 'P16', name: 'Soft Skills & Communication', category: 'General', price: 5000, redeemCoins: 40, rating: 4.2, reviews: 340, stock: 100, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=Soft+Skills' },
  { id: 'P17', name: 'Project Management PMP Prep', category: 'General', price: 11000, redeemCoins: 90, rating: 4.6, reviews: 78, stock: 18, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=PMP+Prep' },
  { id: 'P18', name: 'Graphic Design Fundamentals', category: 'Media', price: 7500, redeemCoins: 60, rating: 4.3, reviews: 156, stock: 33, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=Graphic+Design' },
  { id: 'P19', name: 'IoT & Embedded Systems', category: 'IT-ITeS', price: 13500, redeemCoins: 115, rating: 4.0, reviews: 54, stock: 15, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=IoT+Embedded' },
  { id: 'P20', name: 'Business Analytics with Power BI', category: 'BFSI', price: 10500, redeemCoins: 85, rating: 4.5, reviews: 201, stock: 38, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=Power+BI' },
  { id: 'P21', name: 'Spoken English Fluency', category: 'General', price: 4000, redeemCoins: 30, rating: 4.1, reviews: 412, stock: 200, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=English+Fluency' },
  { id: 'P22', name: 'DevOps & CI/CD Pipeline', category: 'IT-ITeS', price: 17000, redeemCoins: 145, rating: 4.7, reviews: 123, stock: 29, image: 'https://placehold.co/300x200/165C3F/FFFFFF?text=DevOps' },
];

export const paymentHistory = [
  { id: 'ORD-1001', item: 'React Frontend Engineering - Full Course', date: '22 Apr 2026', amount: 18000, status: 'Paid', items: ['Course access', 'Lab materials'], invoiceId: 'INV-2026-1001' },
  { id: 'ORD-1002', item: 'Data Analytics Essentials - Module 1', date: '15 Apr 2026', amount: 4500, status: 'Paid', items: ['Excel Mastery', 'SQL Fundamentals'], invoiceId: 'INV-2026-1002' },
  { id: 'ORD-1003', item: 'Skill Wallet Premium Subscription', date: '02 Apr 2026', amount: 499, status: 'Paid', items: ['Premium access 1 month'], invoiceId: 'INV-2026-1003' },
  { id: 'ORD-1004', item: 'Digital Marketing Growth Kit', date: '10 Apr 2026', amount: 9500, status: 'Paid', items: ['Video lectures', 'Templates'], invoiceId: 'INV-2026-1004' },
  { id: 'ORD-1005', item: 'Python for Data Analysis', date: '05 Apr 2026', amount: 8500, status: 'Refunded', items: ['Course access'], invoiceId: 'INV-2026-1005' },
];

export const refundRequests = [
  { id: 'REF-101', orderId: 'ORD-1005', item: 'Python for Data Analysis', reason: 'Purchased wrong course', status: 'Approved', amount: 8500, requestedOn: '06 Apr 2026', resolvedOn: '08 Apr 2026' },
  { id: 'REF-102', orderId: 'ORD-1002', item: 'Data Analytics Essentials - Module 1', reason: 'Course content did not match description', status: 'Pending', amount: 4500, requestedOn: '20 Apr 2026', resolvedOn: '' },
];

export const cartItems = [
  { productId: 'P5', name: 'Full Stack MERN Bootcamp', price: 25000, quantity: 1, redeemCoins: 220 },
];

export const studentTestSubmissions = [
  { testName: 'Responsive Design Quiz', course: 'React Frontend Engineering', subject: 'HTML/CSS Foundations', score: 4, total: 5, percentage: 80, status: 'Passed', date: '20 Apr 2026', answers: [0, 1, 1, 1, 1] },
  { testName: 'Hooks & Effects', course: 'React Frontend Engineering', subject: 'React Core', score: 5, total: 5, percentage: 100, status: 'Excellent', date: '18 Apr 2026', answers: [1, 1, 1, 1, 1] },
  { testName: 'Advanced Formulas', course: 'Data Analytics Essentials', subject: 'Excel Mastery', score: 3, total: 5, percentage: 60, status: 'Passed', date: '15 Apr 2026', answers: [0, 2, 1, 2, 1] },
];

// ===== PUBLIC WEBSITE DATA =====

export const announcementTicker = [
  'Admissions open for 2026-27 academic year. Apply before 30 June 2026.',
  'ASAP Kerala partners with Infosys for Generative AI skill development programme.',
  '16th Community Skill Park inaugurated at Kasaragod district.',
  'NCVET approved 42 new course pathways under ASAP Kerala framework.',
  'Superskill Hero Awards 2026 nominations are now live.',
];

export const newsItems = [
  {
    id: 1,
    title: 'ASAP Kerala launches AI-driven placement support system',
    date: '18 Apr 2026',
    category: 'Technology',
    excerpt: 'New AI-powered platform connects 50,000+ trained students directly with 200+ hiring partners across IT, Healthcare, and BFSI sectors.',
  },
  {
    id: 2,
    title: 'Community Skill Parks reach 16 districts across Kerala',
    date: '12 Apr 2026',
    category: 'Infrastructure',
    excerpt: 'The 16th skill park inaugurated at Kasaragod brings world-class training infrastructure to northern Kerala, covering 19 skill sectors.',
  },
  {
    id: 3,
    title: 'MOU signed with Tata STRIVE for healthcare skilling',
    date: '08 Apr 2026',
    category: 'Partnership',
    excerpt: 'Strategic partnership to deliver certified medical coding and healthcare assistant programmes across all Community Skill Parks.',
  },
  {
    id: 4,
    title: 'Record 85% placement rate for 2025-26 batch graduates',
    date: '01 Apr 2026',
    category: 'Placements',
    excerpt: 'ASAP Kerala achieves highest-ever placement rate with 2,340 students placed in top companies within 3 months of course completion.',
  },
];

export const upcomingEvents = [
  {
    id: 1,
    title: 'Career Sprint Kerala 2026',
    date: '26 - 28 Apr 2026',
    time: '9:00 AM - 5:00 PM',
    location: 'Thiruvananthapuram Skill Park',
    type: 'Career Fair',
    status: 'Registration Open',
    description: 'Three-day mega career event featuring 50+ employers, mock interviews, resume clinics, and industry talks.',
  },
  {
    id: 2,
    title: 'Generative AI Workshop for Trainers',
    date: '02 May 2026',
    time: '10:00 AM - 4:00 PM',
    location: 'Online (Webex)',
    type: 'Workshop',
    status: 'Limited Seats',
    description: 'Master trainer certification in Generative AI and Prompt Engineering for ASAP Kerala faculty members.',
  },
  {
    id: 3,
    title: 'District Skill Olympiad 2026',
    date: '15 May 2026',
    time: '9:00 AM - 6:00 PM',
    location: 'Kochi Community Skill Park',
    type: 'Competition',
    status: 'Coming Soon',
    description: 'State-level skill competition across coding, design, healthcare simulation, and digital marketing tracks.',
  },
  {
    id: 4,
    title: 'Industry Connect: Healthcare Sector',
    date: '22 May 2026',
    time: '2:00 PM - 5:00 PM',
    location: 'Kozhikode Skill Park',
    type: 'Networking',
    status: 'Registration Open',
    description: 'Direct interaction with Apollo, Aster DM, and other leading healthcare employers for medical coding and billing roles.',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Athira Krishnan',
    role: 'Data Analyst',
    company: 'Infosphere Technologies',
    course: 'Data Analytics Associate',
    college: 'College of Engineering, Trivandrum',
    quote: 'ASAP Kerala transformed my career. The Data Analytics course gave me hands-on experience with real industry datasets. Within 2 months of completing the course, I was placed at Infosphere. The skill coins and gamification made learning addictive!',
    avatar: 'AK',
  },
  {
    id: 2,
    name: 'Nikhil Prasad',
    role: 'Frontend Developer',
    company: 'FinAxis Solutions',
    course: 'Full Stack Development with MERN',
    college: 'Model Engineering College, Kochi',
    quote: 'The MERN stack programme was intensive and placement-focused. What stood out was the mentorship from industry professionals and the Careerlink platform that connected me directly with employers. My salary doubled after this certification.',
    avatar: 'NP',
  },
  {
    id: 3,
    name: 'Dr. Rema Nair',
    role: 'Master Trainer & Mentor',
    company: 'ASAP Kerala',
    course: 'Medical Coding & Billing',
    college: 'Training Faculty',
    quote: 'As a master trainer, I have seen thousands of students transform through ASAP Kerala programmes. The blend of NCVET-aligned curriculum, hands-on labs at Community Skill Parks, and strong industry partnerships creates truly employable graduates.',
    avatar: 'RN',
  },
  {
    id: 4,
    name: 'Sandra Joseph',
    role: 'Medical Coding Associate',
    company: 'LifeCare Hospitals',
    course: 'Medical Coding & Billing Analyst',
    college: 'St. Teresa\'s College, Ernakulam',
    quote: 'Coming from a non-technical background, I was worried about transitioning to healthcare IT. The ASAP Kerala programme broke everything down step-by-step. The doubt sessions and AI chatbot helped me clear concepts at my own pace.',
    avatar: 'SJ',
  },
];

export const partnerLogos = [
  { name: 'Government of Kerala', category: 'Government' },
  { name: 'NSDC', category: 'National Partner' },
  { name: 'NCVET', category: 'Regulatory' },
  { name: 'Tata STRIVE', category: 'Industry Partner' },
  { name: 'Infosys', category: 'Industry Partner' },
  { name: 'NSDC International', category: 'International' },
  { name: 'Skill India', category: 'National Partner' },
  { name: 'Kerala Academy for Skills Excellence', category: 'Government' },
];

export const quickLinks = [
  { label: 'About Us', slug: 'about-us' },
  { label: 'All Courses', slug: 'all-courses' },
  { label: 'Community Skill Parks', slug: 'community-skill-parks' },
  { label: 'Careerlink', slug: 'careerlink' },
  { label: 'Events', slug: 'events' },
  { label: 'Noticeboard', slug: 'noticeboard' },
  { label: 'Tenders', slug: 'tenders' },
  { label: 'RTI Act', slug: 'rti-act' },
];

export const footerCourses = [
  { label: 'Generative AI & Prompt Engineering', slug: 'all-courses' },
  { label: 'Full Stack Development (MERN)', slug: 'all-courses' },
  { label: 'Medical Coding & Billing', slug: 'all-courses' },
  { label: 'Digital Marketing Executive', slug: 'all-courses' },
  { label: 'Data Analytics Associate', slug: 'all-courses' },
];

export const contactInfo = {
  address: 'ASAP Kerala, 3rd Floor, KINFRA Film and Video Park,\nSpecial Economic Zone, Sainik School P.O,\nThiruvananthapuram - 695 585, Kerala',
  phone: '+91 471 252 7200',
  email: 'info@asapkerala.gov.in',
  helpline: '1800 123 ASAP (2727)',
  hours: 'Mon - Fri: 9:00 AM - 5:30 PM',
};

