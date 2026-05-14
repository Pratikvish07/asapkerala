# Frontend-Backend Integration: Detailed File Issues & Fixes

## Overview
This document provides line-by-line analysis of each frontend file and specifies exactly what needs to change to align with backend.

---

## 🔴 PRIORITY P0 - CRITICAL PATH

### 1. AuthContext.tsx
**Location:** [frontend/src/contexts/AuthContext.tsx](frontend/src/contexts/AuthContext.tsx)  
**Severity:** CRITICAL  
**Impact:** All authentication, login, registration

#### Issues:

**Issue 1.1: Hardcoded Admin Credentials (Lines 68-69)**
```typescript
// ❌ CURRENT (SECURITY RISK)
const ADMIN_EMAIL = 'admin@asapkerala.gov.in';
const ADMIN_PASSWORD = 'admin123';
```
**Problem:** Credentials in code, not secure  
**Fix:** Remove entirely, use backend validation only  

**Issue 1.2: No JWT Token Management**
```typescript
// ❌ CURRENT
// No token storage, no JWT handling

// ✅ REQUIRED
export type AuthContextType = {
  user: AuthUser | null;
  token: string | null;  // ADD THIS
  isAuthenticated: boolean;
  login: async (email, password) => Promise<AuthResult>;  // Make async
  logout: () => void;
  // ...
};
```

**Issue 1.3: Mock Login Function (Lines 95-111)**
```typescript
// ❌ CURRENT
login: (email: string, password: string, role: UserRole) => AuthResult {
  const registrations = loadRegistrations();
  const user = registrations.find(
    (r) => r.email === email && r.password === password && r.status === 'approved'
  );
  if (!user) return { ok: false, message: 'Invalid credentials' };
  // ... localStorage operations
}

// ✅ REQUIRED
login: async (email: string, password: string) => Promise<AuthResult> {
  const apiClient = new ApiClient();
  const response = await apiClient.login(email, password);
  localStorage.setItem('asap_jwt_token', response.token);
  setUser(response.user);
  setToken(response.token);
  return { ok: true, message: 'Login successful' };
}
```

**Issue 1.4: getStudentEnrollments() Uses localStorage (Lines 195-202)**
```typescript
// ❌ CURRENT
getStudentEnrollments: (studentEmail: string) => {
  const enrollments = loadEnrollments();
  return enrollments.filter((e) => e.studentEmail === studentEmail);
}

// ✅ REQUIRED
getStudentEnrollments: async (studentEmail: string) => {
  const apiClient = new ApiClient();
  const { enrollments } = await apiClient.getStudentEnrollments();
  return enrollments;
}
```

**Issue 1.5: Register Function Uses localStorage (Lines 155-180)**
```typescript
// ❌ CURRENT
registerStudent: (payload: RegistrationInput) => AuthResult {
  const registrations = loadRegistrations();
  // ... save to localStorage

// ✅ REQUIRED
registerStudent: async (payload: RegistrationInput) => Promise<AuthResult> {
  const apiClient = new ApiClient();
  const response = await apiClient.register(payload);
  localStorage.setItem('asap_jwt_token', response.token);
  setUser(response.user);
  return { ok: true, message: 'Registration successful' };
}
```

**Issue 1.6: Starter Registrations (Lines 73-94)**
```typescript
// ❌ CURRENT
const starterRegistrations: RegistrationRecord[] = [
  { id: 'reg-approved-1', name: 'Athira K', ... },
  // ... hardcoded test data

// ✅ REQUIRED
// REMOVE ENTIRELY - Backend will provide real data
```

#### Updated AuthContext Type:
```typescript
export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'active' | 'pending' | 'rejected';  // ADD (from backend)
  college?: string;  // ADD (from backend)
};

type AuthContextType = {
  user: AuthUser | null;
  token: string | null;  // ADD
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<AuthResult>;  // Remove role param, make async
  logout: () => void;
  registerStudent: (payload: RegistrationInput) => Promise<AuthResult>;  // Make async
  purchaseCourseForRegisteredStudent: (payload) => Promise<AuthResult>;  // Make async
  getStudentEnrollments: () => Promise<StudentEnrollmentRecord[]>;  // Make async, no param
};
```

---

### 2. Login.tsx
**Location:** [frontend/src/pages/Login.tsx](frontend/src/pages/Login.tsx)  
**Severity:** CRITICAL  
**Impact:** User authentication

#### Issues:

**Issue 2.1: Demo Credentials Stored in Code (Lines 15-28)**
```typescript
// ❌ CURRENT
const DEMO_CREDENTIALS = {
  admin: {
    email: 'admin@asapkerala.gov.in',
    password: 'admin123',
    role: 'admin' as const,
  },
  student: {
    email: 'athira@student.asap',
    password: 'student123',
    role: 'student' as const,
  },
};
```
**Problem:** Credentials exposed in frontend code  
**Fix:** Move to backend or environment variable

**Issue 2.2: applyDemoCredentials Function (Lines 45-51)**
```typescript
// ❌ CURRENT
const applyDemoCredentials = (type: keyof typeof DEMO_CREDENTIALS) => {
  const demo = DEMO_CREDENTIALS[type];
  setRole(demo.role);
  setEmail(demo.email);
  setPassword(demo.password);
  setError('');
};

// ✅ REQUIRED - Option A: Keep for convenience but auto-login
const applyDemoCredentials = async (type: 'admin' | 'student') => {
  const demo = DEMO_CREDENTIALS[type];
  setEmail(demo.email);
  setPassword(demo.password);
  setError('');
  // Auto submit the form
  handleSubmit({ 
    preventDefault: () => {} 
  } as React.FormEvent);
};

// ✅ REQUIRED - Option B: Better - show demo info but don't pre-fill
const showDemoInfo = (type: 'admin' | 'student') => {
  // Just show a message, don't auto-fill
  setError(`Demo ${type}: Use credentials from backend documentation`);
};
```

**Issue 2.3: handleSubmit Logic (Lines 53-67)**
```typescript
// ❌ CURRENT
const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  setIsLoading(true);
  
  // Simulate a slight network delay for professional feel
  setTimeout(() => {
    const result = login(email, password, role);  // Wrong signature
    if (!result.ok) {
      setError(result.message);
      setIsLoading(false);
      return;
    }
    setError('');
    navigate(role === 'admin' ? '/tbb' : '/student/dashboard');
  }, 600);
};

// ✅ REQUIRED
const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  setIsLoading(true);
  
  try {
    const result = await login(email, password);  // Updated signature
    if (!result.ok) {
      setError(result.message);
      setIsLoading(false);
      return;
    }
    setError('');
    // Determine role from returned user data
    navigate(user?.role === 'admin' ? '/tbb' : '/student/dashboard');
  } catch (error) {
    setError('Login failed. Please try again.');
    setIsLoading(false);
  }
};
```

**Issue 2.4: No Role Selection Needed (Lines 33-34)**
```typescript
// ❌ CURRENT
const [role, setRole] = useState<'student' | 'admin'>('student');

// ✅ REQUIRED - REMOVE
// Role comes from backend user object after login
```

**Issue 2.5: HTML Role Selection UI (Around Line 155)**
```typescript
// ❌ CURRENT - Role selection UI
<div className="space-y-2">
  <label className="text-sm font-semibold text-slate-700">User Type</label>
  <div className="grid grid-cols-2 gap-2">
    <button
      type="button"
      onClick={() => setRole('student')}
      className={...}
    >
      Student
    </button>
    <button
      type="button"
      onClick={() => setRole('admin')}
      className={...}
    >
      Admin
    </button>
  </div>
</div>

// ✅ REQUIRED - REMOVE
// Backend will determine role from database
```

---

### 3. Register.tsx
**Location:** [frontend/src/pages/Register.tsx](frontend/src/pages/Register.tsx)  
**Severity:** CRITICAL  
**Impact:** User registration, account creation

#### Issues:

**Issue 3.1: No API Call on Submit**
```typescript
// ❌ CURRENT - Just calls localStorage-based registerStudent
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const result = useAuth().registerStudent({
    name: formData.name,
    email: formData.email,
    phone: formData.phone,
    // ...
  });

// ✅ REQUIRED - Call API instead
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const apiClient = new ApiClient();
  const result = await apiClient.register({
    name: formData.name,
    email: formData.email,
    password: formData.password,
    phone: formData.phone,
    college: formData.college,
  });
  
  if (result.ok) {
    localStorage.setItem('asap_jwt_token', result.token);
    navigate('/student/dashboard');
  }
};
```

---

## 🟠 PRIORITY P1 - HIGH IMPACT FEATURES

### 4. StudentCoursesPage.tsx
**Location:** [frontend/src/pages/student/StudentCoursesPage.tsx](frontend/src/pages/student/StudentCoursesPage.tsx)  
**Severity:** HIGH  
**Impact:** Student course display, enrollment tracking

#### Issues:

**Issue 4.1: Uses getStudentEnrollments from Auth (Line 9)**
```typescript
// ❌ CURRENT
const { user, getStudentEnrollments } = useAuth();
const enrolledCourses = user ? getStudentEnrollments(user.email) : [];

// ✅ REQUIRED
const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchCourses = async () => {
    try {
      const data = await apiClient.getStudentEnrollments();
      setEnrolledCourses(data.courses);
    } catch (error) {
      console.error('Failed to fetch courses', error);
    } finally {
      setLoading(false);
    }
  };
  fetchCourses();
}, []);

if (loading) return <div>Loading...</div>;
```

**Issue 4.2: Uses Mock Data as Fallback (Lines 16-18)**
```typescript
// ❌ CURRENT
enrolledCourses.length > 0
  ? enrolledCourses.map((course, index) => (
  : studentCourseCards.map((course) => (

// ✅ REQUIRED - Remove mock data fallback
if (enrolledCourses.length === 0) {
  return <EmptyStateComponent />;
}

enrolledCourses.map((course) => (
  // Render course
))
```

**Issue 4.3: Fee Field Type Mismatch (Line 33)**
```typescript
// ❌ CURRENT
<Mini label="Fee" value={course.fee} />

// ✅ REQUIRED - Convert number to currency string
<Mini 
  label="Fee" 
  value={`₹${(course.fee || 0).toLocaleString('en-IN')}`} 
/>
```

**Issue 4.4: Mentor Display Issue (Line 31)**
```typescript
// ❌ CURRENT
<Mini label="Mentor" value={course.mentor || 'Assigned by ASAP Kerala'} />

// ✅ REQUIRED - Handle array of mentors
<Mini 
  label="Mentors" 
  value={course.mentors?.map(m => m.name).join(', ') || 'Assigned by ASAP Kerala'} 
/>
```

---

### 5. StudentTestPage.tsx
**Location:** [frontend/src/pages/student/StudentTestPage.tsx](frontend/src/pages/student/StudentTestPage.tsx)  
**Severity:** HIGH  
**Impact:** Test taking, assessment tracking

#### Critical Missing Integration:
```typescript
// ❌ CURRENT - No API calls
// Just renders mock test data

// ✅ REQUIRED - Complete integration:
const [tests, setTests] = useState<Test[]>([]);

// On component load
useEffect(() => {
  const fetchTests = async () => {
    const data = await apiClient.getTests();
    setTests(data.tests);
  };
  fetchTests();
}, []);

// On test submission
const submitTest = async (testId: string, answers: Answer[]) => {
  const result = await apiClient.submitTest(testId, { answers });
  // Store result, show score, award coins
};

// Fetch results
const getResults = async (testId: string) => {
  const result = await apiClient.getTestResult(testId);
  return result;
};
```

---

### 6. StudentAssignmentPage.tsx
**Location:** [frontend/src/pages/student/StudentAssignmentPage.tsx](frontend/src/pages/student/StudentAssignmentPage.tsx)  
**Severity:** HIGH  
**Impact:** Assignment submission, grading

#### Same pattern as tests - needs complete API integration:
```typescript
// ❌ CURRENT - No API calls

// ✅ REQUIRED
- GET /api/assignments (fetch all)
- POST /api/assignments/:id/submit (submit work)
- GET /api/assignments/:id/submissions (check status)
```

---

### 7. AdminCoursesPage.tsx
**Location:** [frontend/src/pages/tbb/AdminCoursesPage.tsx](frontend/src/pages/tbb/AdminCoursesPage.tsx)  
**Severity:** HIGH  
**Impact:** Course management, admin operations

#### Issues:

**Issue 7.1: No Create Course API Call**
```typescript
// ❌ CURRENT - Saves to localStorage only
const handleCreateCourse = (data) => {
  // ... localStorage operations

// ✅ REQUIRED
const handleCreateCourse = async (data) => {
  const apiClient = new ApiClient();
  await apiClient.createCourse(data);
  // Refresh courses list
  fetchCourses();
};
```

**Issue 7.2: No Update Course API Call**
```typescript
// ❌ CURRENT - localStorage only
const handleUpdateCourse = (courseId, data) => {
  // ... localStorage

// ✅ REQUIRED
const handleUpdateCourse = async (courseId, data) => {
  await apiClient.updateCourse(courseId, data);
  fetchCourses();
};
```

**Issue 7.3: No Delete Course API Call**
```typescript
// ❌ CURRENT - localStorage only
const handleDeleteCourse = (courseId) => {
  // ... localStorage

// ✅ REQUIRED
const handleDeleteCourse = async (courseId) => {
  await apiClient.deleteCourse(courseId);
  fetchCourses();
};
```

**Issue 7.4: Uses Mock Course List**
```typescript
// ❌ CURRENT
const courses = adminCourseCards; // from mockData

// ✅ REQUIRED
const [courses, setCourses] = useState([]);
useEffect(() => {
  fetchCourses();
}, []);

const fetchCourses = async () => {
  const data = await apiClient.getCourses();
  setCourses(data.courses);
};
```

---

### 8. AdminUsersPage.tsx
**Location:** [frontend/src/pages/tbb/AdminUsersPage.tsx](frontend/src/pages/tbb/AdminUsersPage.tsx)  
**Severity:** HIGH  
**Impact:** User management, approvals

#### Critical Issues:
```typescript
// ❌ CURRENT - All operations in localStorage

// ✅ REQUIRED
- GET /api/admin/users -> Fetch all users
- POST /api/admin/users/:id/approve -> Approve user
- DELETE /api/admin/users/:id -> Reject/delete user
- GET /api/admin/users/:id/stats -> Get user stats

// Example:
const approveUser = async (userId) => {
  await apiClient.post(`/admin/users/${userId}/approve`);
  await fetchUsers(); // Refresh list
};
```

---

### 9. AdminEventsPage.tsx
**Location:** [frontend/src/pages/tbb/AdminEventsPage.tsx](frontend/src/pages/tbb/AdminEventsPage.tsx)  
**Severity:** HIGH  
**Impact:** Event management

#### Same pattern - needs API integration for:
- GET /api/admin/events
- POST /api/admin/events
- PUT /api/admin/events/:id
- DELETE /api/admin/events/:id

---

## 🟡 PRIORITY P2 - SECONDARY FEATURES

### 10. StudentForumPage.tsx
**Location:** [frontend/src/pages/student/StudentForumPage.tsx](frontend/src/pages/student/StudentForumPage.tsx)  
**Severity:** MEDIUM  
**Impact:** Community engagement

#### Required Integration:
```typescript
// Endpoints needed:
- GET /api/community/threads
- POST /api/community/threads (create)
- POST /api/community/threads/:id/replies
- PUT /api/community/threads/:id/likes
```

---

### 11. StudentDoubtPage.tsx
**Location:** [frontend/src/pages/student/StudentDoubtPage.tsx](frontend/src/pages/student/StudentDoubtPage.tsx)  
**Severity:** MEDIUM  
**Impact:** Doubt resolution

#### Required Integration:
```typescript
// Endpoints needed:
- GET /api/community/doubts
- POST /api/community/doubts (raise doubt)
- PUT /api/community/doubts/:id (mark resolved)
```

---

### 12. StudentCoinManagementPage.tsx
**Location:** [frontend/src/pages/student/StudentCoinManagementPage.tsx](frontend/src/pages/student/StudentCoinManagementPage.tsx)  
**Severity:** MEDIUM  
**Impact:** Skill coin economy

#### Required Integration:
```typescript
// Endpoints needed:
- GET /api/coins/balance
- POST /api/coins/redeem
- GET /api/coins/transactions
- GET /api/coins/rewards
```

---

### 13. StudentCompaniesPage.tsx & StudentInternshipsPage.tsx
**Location:** [frontend/src/pages/student/StudentCompaniesPage.tsx](frontend/src/pages/student/StudentCompaniesPage.tsx)  
**Severity:** MEDIUM  
**Impact:** Job matching, applications

#### Required Integration:
```typescript
// Placements/Internships endpoints:
- GET /api/opportunities/placements
- GET /api/opportunities/internships
- POST /api/opportunities/:id/apply
- GET /api/opportunities/applications (my applications)
```

---

### 14. MentorContext.tsx
**Location:** [frontend/src/contexts/MentorContext.tsx](frontend/src/contexts/MentorContext.tsx)  
**Severity:** MEDIUM  
**Impact:** Mentor management (admin)

#### Current Issue:
```typescript
// ❌ CURRENT - localStorage based
function loadMentors(): Mentor[] {
  try {
    const raw = localStorage.getItem('asap_mentors');
    if (raw) return JSON.parse(raw);
  } catch { }
  return defaultMentors;
}

// ✅ REQUIRED - API based
async function loadMentors(): Promise<Mentor[]> {
  const apiClient = new ApiClient();
  const data = await apiClient.getMentors();
  return data.mentors;
}

// Update operations also need API calls:
const addMentor = async (mentor) => {
  await apiClient.addMentor(mentor);
};
```

---

### 15. StudentDashboardPage.tsx
**Location:** [frontend/src/pages/student/StudentDashboardPage.tsx](frontend/src/pages/student/StudentDashboardPage.tsx)  
**Severity:** MEDIUM  
**Impact:** Dashboard data accuracy

#### Issue:
```typescript
// ❌ CURRENT - Aggregates mock data
const enrolledCourses = studentDashboardStats.find(s => s.label === 'Enrolled courses');

// ✅ REQUIRED - Fetch from API
useEffect(() => {
  const fetchDashboardData = async () => {
    const [courses, tests, coins] = await Promise.all([
      apiClient.getStudentEnrollments(),
      apiClient.getStudentTestResults(),
      apiClient.getSkillCoinBalance(),
    ]);
    // Update dashboard with real data
  };
  fetchDashboardData();
}, []);
```

---

## ✅ FILES THAT ARE GOOD

### No Changes Needed:
- **StudentAiChatbotPage.tsx** - Only calls OpenAI API (external), not backend
- **UI Components** - No business logic, just presentation
- **Layout Components** - No changes needed

---

## 🔧 Required New Files

### 1. src/services/api.ts (NEW)
```typescript
import { User, Course, Test, Assignment, Forum, SkillCoin } from './types';

export class ApiClient {
  private baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
  
  private async request<T>(
    method: string,
    path: string,
    body?: any
  ): Promise<T> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    
    const token = localStorage.getItem('asap_jwt_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    const response = await fetch(`${this.baseURL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
    
    if (!response.ok) {
      if (response.status === 401) {
        // Token expired, logout user
        localStorage.removeItem('asap_jwt_token');
        window.location.href = '/login';
      }
      const error = await response.json();
      throw new Error(error.error || 'API request failed');
    }
    
    return response.json();
  }
  
  // Auth
  async login(email: string, password: string) {
    return this.request<{ user: User; token: string }>('POST', '/auth/login', {
      email,
      password,
    });
  }
  
  async register(data: any) {
    return this.request<{ user: User; token: string }>('POST', '/auth/register', data);
  }
  
  async getProfile() {
    return this.request<{ user: User }>('GET', '/auth/profile');
  }
  
  // Courses
  async getCourses(filters?: any) {
    const params = new URLSearchParams(filters || {});
    return this.request<{ courses: Course[] }>('GET', `/courses?${params}`);
  }
  
  async getCourse(id: string) {
    return this.request<{ course: Course }>('GET', `/courses/${id}`);
  }
  
  async enrollCourse(courseId: string) {
    return this.request<{ enrollment: any }>('POST', `/courses/${courseId}/enroll`);
  }
  
  async getStudentEnrollments() {
    return this.request<{ courses: Course[] }>('GET', '/courses/student/enrollments');
  }
  
  // ... Continue with all other endpoints
}

export const apiClient = new ApiClient();
```

### 2. src/hooks/useApi.ts (NEW)
```typescript
import { useState, useCallback } from 'react';

export function useApi<T>(
  apiCall: () => Promise<T>,
  immediate = true
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  
  const execute = useCallback(async () => {
    try {
      setLoading(true);
      const result = await apiCall();
      setData(result);
      setError(null);
      return result;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [apiCall]);
  
  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [immediate, execute]);
  
  return { data, loading, error, execute };
}
```

---

## 📝 Summary of Changes

### Files to Update (15 files)
1. AuthContext.tsx - Remove hardcoded credentials, add JWT management
2. Login.tsx - Remove demo credentials, call API
3. Register.tsx - Call registration API
4. StudentCoursesPage.tsx - Fetch courses from API
5. StudentTestPage.tsx - Fetch and submit tests via API
6. StudentAssignmentPage.tsx - Fetch and submit assignments via API
7. AdminCoursesPage.tsx - Full CRUD operations via API
8. AdminUsersPage.tsx - User management via API
9. AdminEventsPage.tsx - Event management via API
10. StudentForumPage.tsx - Forum operations via API
11. StudentDoubtPage.tsx - Doubt system via API
12. StudentCoinManagementPage.tsx - Coin operations via API
13. StudentCompaniesPage.tsx - Job listings via API
14. StudentInternshipsPage.tsx - Internship listings via API
15. MentorContext.tsx - Mentor operations via API

### Files to Create (2 files)
1. src/services/api.ts - API client
2. src/hooks/useApi.ts - API hook utility

### Files to Keep (unchanged)
- All mockData files (as fallback)
- All UI components
- All layout components
- StudentAiChatbotPage.tsx

### Environment Files to Update
- .env - Add VITE_API_BASE_URL

---

**End of Detailed File Analysis**
