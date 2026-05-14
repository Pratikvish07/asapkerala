# Frontend-Backend Alignment Report
**ASAP Kerala LMS Project**  
**Date: May 1, 2026**  
**Status: ⚠️ CRITICAL - Frontend not connected to Backend API**

---

## 📋 Executive Summary

The frontend and backend are **not currently aligned**. The frontend is a fully functional mockup using **localStorage + mock data**, while the backend has all API endpoints fully implemented. **Zero API calls** are being made from the frontend to the backend.

### Current State:
- ✅ Backend: 48 API endpoints fully implemented with MongoDB
- ❌ Frontend: All data stored in localStorage, no API integration
- ❌ Authentication: Uses hardcoded demo credentials
- ❌ API Connection: No `fetch()` or `axios` calls to backend
- ❌ Environment: Missing `VITE_API_BASE_URL` in .env

---

## 🔴 Critical Issues

### Issue #1: No API Integration
**Severity:** CRITICAL  
**Current State:** Frontend uses localStorage exclusively  
**Required State:** Frontend should make REST API calls to backend  
**Files Affected:** 30+ component files, 2 context files

### Issue #2: Authentication Not Connected
**Severity:** CRITICAL  
**Current State:** 
```typescript
// AuthContext.tsx - Lines 68-69
const ADMIN_EMAIL = 'admin@asapkerala.gov.in';
const ADMIN_PASSWORD = 'admin123';
```
Hardcoded credentials stored in code.

**Required State:** JWT token-based authentication via `POST /api/auth/login`

### Issue #3: Data Structure Misalignment
**Severity:** HIGH  
**Current State:** Frontend expects custom fields in localStorage objects  
**Required State:** Frontend should align with backend MongoDB model schema

### Issue #4: Missing HTTP Client
**Severity:** HIGH  
**Current State:** No axios/fetch utility layer  
**Required State:** Centralized API client for all requests

---

## 📊 Detailed Alignment Analysis

### 1. AUTHENTICATION SYSTEM

#### Frontend Current Implementation (AuthContext.tsx)
```typescript
type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole; // 'student' | 'admin'
};

// Hardcoded credentials
const ADMIN_EMAIL = 'admin@asapkerala.gov.in';
const ADMIN_PASSWORD = 'admin123';

// Mock login function
login: (email: string, password: string, role: UserRole) => AuthResult
```

#### Backend Implementation (authController.ts)
```typescript
// POST /api/auth/register
POST /api/auth/login -> Returns { user, token }
GET /api/auth/profile -> Requires JWT
PUT /api/auth/profile -> Requires JWT
```

#### Issues Found:
1. ❌ Frontend hardcodes admin credentials
2. ❌ No JWT token storage in frontend
3. ❌ Frontend doesn't call /api/auth/login endpoint
4. ❌ Frontend doesn't use JWT for subsequent requests
5. ⚠️ Backend returns more fields: `status`, `college` not used in frontend

#### Required Changes:
- Remove hardcoded credentials
- Implement JWT token management
- Add API call to `/api/auth/login`
- Add JWT to Authorization headers for all requests
- Update AuthUser type to include `status`, `college`

---

### 2. COURSE MANAGEMENT

#### Frontend Data Structure (StudentCoursesPage.tsx)
```typescript
StudentEnrollmentRecord = {
  id: string;
  studentId: string;
  studentEmail: string;
  courseId: string;
  courseTitle: string;
  sector: string;
  mode: string;
  duration: string;
  fee: string;
  mentor: string;
  purchasedAt: string;
}
```

#### Backend Data Structure (Course Model)
```typescript
{
  _id: ObjectId;
  title: string;
  description: string;
  sector: string;
  mode: string;        // 'Online' | 'Offline' | 'Hybrid'
  duration: string;
  fee: number;         // ⚠️ Mismatch: Frontend expects string
  nsqfLevel: number;   // ⚠️ Not in frontend
  status: string;      // 'active' | 'archived'
  mentors: [ObjectId]; // ⚠️ Array, not single string
  createdBy: ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
```

#### Issues Found:
1. ❌ Frontend calls `getStudentEnrollments()` from mock data
2. ❌ No call to `GET /api/courses` endpoint
3. ❌ No call to `GET /api/courses/:id` endpoint
4. ❌ Fee field type mismatch (string vs number)
5. ❌ Mentors field mismatch (single string vs array)
6. ❌ No call to `POST /api/courses/:id/enroll` for enrollment
7. ✅ Sector, mode, duration fields align

#### Affected Frontend Files:
- [StudentCoursesPage.tsx](frontend/src/pages/student/StudentCoursesPage.tsx)
- [StudentGenericModulePage.tsx](frontend/src/pages/student/StudentGenericModulePage.tsx)
- [TBB AdminCoursesPage](frontend/src/pages/tbb/AdminCoursesPage.tsx)
- [AuthContext.tsx](frontend/src/contexts/AuthContext.tsx) - getStudentEnrollments()

#### Required Changes:
- Replace localStorage with `GET /api/courses`
- Replace `getStudentEnrollments()` with `GET /api/courses/student/enrollments`
- Call `POST /api/courses/:id/enroll` on enrollment
- Convert fee from string to number
- Handle mentors array properly

---

### 3. TESTS & ASSIGNMENTS

#### Frontend Current Usage (StudentTestPage.tsx)
```typescript
// Currently using mock data from mockData.ts
// No API calls made
```

#### Backend Endpoints Available
```
POST   /api/tests
GET    /api/tests
GET    /api/tests/:id
POST   /api/tests/:id/submit
GET    /api/tests/:id/results
GET    /api/tests/leaderboard

POST   /api/assignments
GET    /api/assignments
POST   /api/assignments/:id/submit
GET    /api/assignments/:id/submissions
PUT    /api/assignments/:id/grade
```

#### Issues Found:
1. ❌ No API calls to test endpoints
2. ❌ No API calls to assignment endpoints
3. ❌ Frontend doesn't submit test answers to backend
4. ❌ Frontend doesn't fetch results from backend
5. ✅ Backend has comprehensive test/assignment system

#### Affected Frontend Files:
- `StudentTestPage.tsx`
- `StudentAssignmentPage.tsx`
- TBB Admin test/assignment management pages

#### Required Changes:
- Implement API calls to all test endpoints
- Implement API calls to all assignment endpoints
- Connect test submission to backend grading
- Fetch and display results from backend
- Implement leaderboard from backend data

---

### 4. SKILL COINS SYSTEM

#### Frontend Current State (StudentCoinManagementPage.tsx)
```typescript
// Using mock data and localStorage
// No API integration
```

#### Backend Endpoints Available
```
GET    /api/coins/balance
POST   /api/coins/add
POST   /api/coins/redeem
GET    /api/coins/transactions
GET    /api/coins/rewards
GET    /api/coins/redemptions
```

#### Issues Found:
1. ❌ No calls to any coin endpoints
2. ❌ No integration with backend wallet system
3. ❌ No reward tracking from backend
4. ❌ No transaction history

#### Required Changes:
- Connect to `GET /api/coins/balance`
- Connect to `POST /api/coins/redeem`
- Implement reward notifications via backend
- Fetch transaction history from backend

---

### 5. FORUM & DOUBTS

#### Frontend Current State (StudentForumPage.tsx)
```typescript
// Using mock data
// No API integration
```

#### Backend Endpoints Available
```
GET    /api/community/threads
POST   /api/community/threads
GET    /api/community/threads/:id
POST   /api/community/threads/:id/replies

GET    /api/community/doubts
POST   /api/community/doubts
PUT    /api/community/doubts/:id
```

#### Issues Found:
1. ❌ No API calls to forum endpoints
2. ❌ No real-time thread updates
3. ❌ No answer tracking from backend
4. ❌ No doubt resolution system

#### Required Changes:
- Connect all forum endpoints
- Implement real-time updates (optional: WebSockets)
- Connect doubt resolution workflow

---

### 6. PLACEMENTS & INTERNSHIPS

#### Frontend Current State (StudentCompaniesPage.tsx, StudentInternshipsPage.tsx)
```typescript
// Using mock data
// No API integration
```

#### Backend Endpoints Available
```
GET    /api/opportunities/placements
POST   /api/opportunities/placements
GET    /api/opportunities/placements/:id
POST   /api/opportunities/placements/:id/apply
GET    /api/opportunities/placements/:id/applications

GET    /api/opportunities/internships
POST   /api/opportunities/internships
POST   /api/opportunities/internships/:id/apply
GET    /api/opportunities/internships/:id/applications
```

#### Issues Found:
1. ❌ No API calls to opportunity endpoints
2. ❌ No application tracking
3. ❌ No company filtering
4. ❌ No application status updates

#### Required Changes:
- Connect to placement/internship endpoints
- Implement application submission
- Show application status from backend
- Display company listings from backend

---

### 7. ADMIN MANAGEMENT

#### Frontend Admin Pages (TBB - Training & Business Bureau)
```typescript
// AdminCoursesPage.tsx - using localStorage
// AdminUsersPage.tsx - using localStorage
// AdminEventsPage.tsx - using localStorage
// etc.
```

#### Backend Admin Endpoints
```
GET    /api/admin/users
POST   /api/admin/users/:id/approve
DELETE /api/admin/users/:id
GET    /api/admin/users/:id/stats

GET    /api/admin/courses
GET    /api/admin/rewards
POST   /api/admin/rewards/:id/approve

GET    /api/admin/attendance
POST   /api/admin/certificates
```

#### Issues Found:
1. ❌ No admin API integration
2. ❌ Admin actions stored only in localStorage
3. ❌ No real approval workflow
4. ❌ No persistence of admin changes

#### Required Changes:
- Connect all admin endpoints
- Implement real approval workflows
- Add proper authorization checks (role-based)
- Persist all admin changes to database

---

## 🔧 API Client Architecture

### Current: Missing Entirely
No centralized API client exists. Frontend should have:

```typescript
// src/services/api.ts
export class ApiClient {
  private baseURL = import.meta.env.VITE_API_BASE_URL;
  
  async request<T>(
    method: string,
    path: string,
    body?: any,
    headers?: Record<string, string>
  ): Promise<T> {
    // Handle JWT token injection
    // Handle errors
    // Handle loading states
  }
  
  // Auth methods
  async login(email: string, password: string): Promise<{ user, token }>
  async register(data: RegistrationData): Promise<{ user, token }>
  async getProfile(): Promise<User>
  
  // Course methods
  async getCourses(filters?): Promise<Course[]>
  async getCourse(id: string): Promise<Course>
  async enrollCourse(courseId: string): Promise<Enrollment>
  
  // Test methods
  async getTests(): Promise<Test[]>
  async submitTest(testId: string, answers): Promise<Result>
  
  // ... All other endpoints
}
```

---

## 📝 Environment Configuration

### Current .env Issues
```env
# ❌ MISSING:
VITE_API_BASE_URL=http://localhost:5000/api

# ✅ CORRECT:
VITE_OPENAI_API_KEY=sk-...
```

### Required .env Updates
```env
# API Configuration
VITE_API_BASE_URL=http://localhost:5000/api
VITE_API_TIMEOUT=30000

# Auth Configuration
VITE_JWT_STORAGE_KEY=asap_jwt_token
VITE_USER_STORAGE_KEY=asap_user

# Feature Flags
VITE_ENABLE_MOCK_DATA=false
```

---

## 📂 File-by-File Alignment Status

### Frontend Files Requiring Changes

#### Authentication Files
| File | Status | Issue | Priority |
|------|--------|-------|----------|
| [AuthContext.tsx](frontend/src/contexts/AuthContext.tsx) | ❌ CRITICAL | Hardcoded credentials, no API calls | P0 |
| [Login.tsx](frontend/src/pages/Login.tsx) | ❌ CRITICAL | Doesn't call /api/auth/login | P0 |
| [Register.tsx](frontend/src/pages/Register.tsx) | ❌ CRITICAL | Doesn't call /api/auth/register | P0 |

#### Course Management Files
| File | Status | Issue | Priority |
|------|--------|-------|----------|
| [StudentCoursesPage.tsx](frontend/src/pages/student/StudentCoursesPage.tsx) | ❌ HIGH | No API calls | P1 |
| [StudentGenericModulePage.tsx](frontend/src/pages/student/StudentGenericModulePage.tsx) | ❌ HIGH | Uses mock data | P1 |
| [AdminCoursesPage.tsx](frontend/src/pages/tbb/AdminCoursesPage.tsx) | ❌ HIGH | No API calls | P1 |
| [MentorContext.tsx](frontend/src/contexts/MentorContext.tsx) | ❌ MEDIUM | Uses localStorage | P2 |

#### Test & Assignment Files
| File | Status | Issue | Priority |
|------|--------|-------|----------|
| [StudentTestPage.tsx](frontend/src/pages/student/StudentTestPage.tsx) | ❌ HIGH | No API calls | P1 |
| [StudentAssignmentPage.tsx](frontend/src/pages/student/StudentAssignmentPage.tsx) | ❌ HIGH | No API calls | P1 |
| [AdminTestPage.tsx](frontend/src/pages/tbb/AdminTestPage.tsx) | ❌ HIGH | No API calls | P1 |

#### Forum & Community Files
| File | Status | Issue | Priority |
|------|--------|-------|----------|
| [StudentForumPage.tsx](frontend/src/pages/student/StudentForumPage.tsx) | ❌ MEDIUM | No API calls | P2 |
| [StudentDoubtPage.tsx](frontend/src/pages/student/StudentDoubtPage.tsx) | ❌ MEDIUM | No API calls | P2 |

#### Opportunities Files
| File | Status | Issue | Priority |
|------|--------|-------|----------|
| [StudentCompaniesPage.tsx](frontend/src/pages/student/StudentCompaniesPage.tsx) | ❌ MEDIUM | No API calls | P2 |
| [StudentInternshipsPage.tsx](frontend/src/pages/student/StudentInternshipsPage.tsx) | ❌ MEDIUM | No API calls | P2 |

#### Other Student Pages
| File | Status | Issue | Priority |
|------|--------|-------|----------|
| [StudentAiChatbotPage.tsx](frontend/src/pages/student/StudentAiChatbotPage.tsx) | ✅ GOOD | Only calls OpenAI API | - |
| [StudentCoinManagementPage.tsx](frontend/src/pages/student/StudentCoinManagementPage.tsx) | ❌ MEDIUM | No API calls | P2 |
| [StudentDashboardPage.tsx](frontend/src/pages/student/StudentDashboardPage.tsx) | ❌ MEDIUM | Aggregates mock data | P2 |

#### Admin Pages
| File | Status | Issue | Priority |
|------|--------|-------|----------|
| [AdminUsersPage.tsx](frontend/src/pages/tbb/AdminUsersPage.tsx) | ❌ HIGH | No API calls | P1 |
| [AdminEventsPage.tsx](frontend/src/pages/tbb/AdminEventsPage.tsx) | ❌ HIGH | No API calls | P1 |
| [AdminRewardsPage.tsx](frontend/src/pages/tbb/AdminRewardsPage.tsx) | ❌ MEDIUM | No API calls | P2 |

#### Data Files
| File | Status | Issue | Priority |
|------|--------|-------|----------|
| [mockData.ts](frontend/src/data/mockData.ts) | ⚠️ KEEP | Used as fallback during migration | - |
| [enhancedMockData.ts](frontend/src/data/enhancedMockData.ts) | ⚠️ KEEP | Used as fallback during migration | - |

---

## 🔗 Backend Files - All Properly Implemented

### ✅ Routes (All Correct)
| File | Endpoints | Status |
|------|-----------|--------|
| [auth.ts](backend/src/routes/auth.ts) | 4 endpoints | ✅ READY |
| [courses.ts](backend/src/routes/courses.ts) | 7 endpoints | ✅ READY |
| [tests.ts](backend/src/routes/tests.ts) | 6 endpoints | ✅ READY |
| [forum.ts](backend/src/routes/forum.ts) | 8 endpoints | ✅ READY |
| [placements.ts](backend/src/routes/placements.ts) | 8 endpoints | ✅ READY |
| [skillCoins.ts](backend/src/routes/skillCoins.ts) | 6 endpoints | ✅ READY |
| [admin.ts](backend/src/routes/admin.ts) | 7 endpoints | ✅ READY |

### ✅ Controllers (All Properly Implemented)
- authController.ts ✅
- courseController.ts ✅
- testController.ts ✅
- assignmentController.ts ✅
- forumController.ts ✅
- placementController.ts ✅
- skillCoinController.ts ✅
- adminController.ts ✅

### ✅ Models (All Defined)
All 12 models are properly defined with:
- Mongoose schemas
- TypeScript interfaces
- Proper validations
- Relationships

---

## 🛠️ Action Plan & Implementation Guide

### Phase 1: Setup (P0 - Do First)
- [ ] Add `VITE_API_BASE_URL` to frontend .env
- [ ] Create API client service (`src/services/api.ts`)
- [ ] Create API hook utilities
- [ ] Implement JWT token management

### Phase 2: Authentication (P0 - Critical)
- [ ] Update [AuthContext.tsx](frontend/src/contexts/AuthContext.tsx) to use API
- [ ] Update [Login.tsx](frontend/src/pages/Login.tsx) to call `/api/auth/login`
- [ ] Update [Register.tsx](frontend/src/pages/Register.tsx) to call `/api/auth/register`
- [ ] Add JWT token storage and injection
- [ ] Add token refresh logic

### Phase 3: Core Features (P1)
- [ ] Connect Course endpoints (pages/student/StudentCoursesPage.tsx)
- [ ] Connect Test endpoints (pages/student/StudentTestPage.tsx)
- [ ] Connect Assignment endpoints (pages/student/StudentAssignmentPage.tsx)
- [ ] Connect Admin endpoints (pages/tbb/AdminCoursesPage.tsx, AdminUsersPage.tsx)

### Phase 4: Secondary Features (P2)
- [ ] Connect Forum endpoints
- [ ] Connect Opportunities endpoints
- [ ] Connect Skill Coins endpoints
- [ ] Connect Admin Rewards endpoints

### Phase 5: Optimization & Testing
- [ ] Remove all mock data dependencies
- [ ] Implement error handling globally
- [ ] Add loading states
- [ ] Test all workflows end-to-end

---

## 🚀 Implementation Examples

### Example 1: Update AuthContext with API

**Before (Current):**
```typescript
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const login = (email: string, password: string, role: UserRole): AuthResult => {
  // Mock login - hardcoded
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD && role === 'admin') {
    return { ok: true, message: 'Login successful' };
  }
  return { ok: false, message: 'Invalid credentials' };
};
```

**After (With API):**
```typescript
const login = async (email: string, password: string, role: UserRole): Promise<AuthResult> => {
  try {
    const response = await apiClient.login(email, password);
    localStorage.setItem('asap_jwt_token', response.token);
    setUser(response.user);
    return { ok: true, message: 'Login successful' };
  } catch (error) {
    return { ok: false, message: error.message };
  }
};
```

### Example 2: Implement API Client

```typescript
// src/services/api.ts
class ApiClient {
  private baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
  
  private getAuthHeader(): Record<string, string> {
    const token = localStorage.getItem('asap_jwt_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
  
  async request<T>(
    method: string,
    path: string,
    body?: any
  ): Promise<T> {
    const headers = {
      'Content-Type': 'application/json',
      ...this.getAuthHeader(),
    };
    
    const response = await fetch(`${this.baseURL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
    
    if (!response.ok) throw new Error(await response.text());
    return response.json();
  }
  
  login(email: string, password: string) {
    return this.request<{ user: User; token: string }>(
      'POST',
      '/auth/login',
      { email, password }
    );
  }
  
  getCourses() {
    return this.request<{ courses: Course[] }>('GET', '/courses');
  }
  
  // ... More methods
}
```

### Example 3: Update Course Page

**Before (Current):**
```typescript
export function StudentCoursesPage() {
  const { user, getStudentEnrollments } = useAuth();
  const enrolledCourses = user ? getStudentEnrollments(user.email) : [];
  // enrolledCourses comes from localStorage
}
```

**After (With API):**
```typescript
export function StudentCoursesPage() {
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchCourses = async () => {
      const { courses } = await apiClient.getStudentEnrollments();
      setEnrolledCourses(courses);
      setLoading(false);
    };
    fetchCourses();
  }, []);
  
  if (loading) return <LoadingSpinner />;
  return (/* Render courses */);
}
```

---

## 📊 Data Type Misalignments to Fix

### 1. Course Fee Type
**Issue:** Frontend expects string, backend returns number
```typescript
// Frontend
fee: string;  // "₹15,000"

// Backend
fee: number;  // 15000
```
**Fix:** Update frontend to use number, format in UI only

### 2. Mentors Field
**Issue:** Frontend expects single string, backend returns array
```typescript
// Frontend
mentor: string;

// Backend
mentors: ObjectId[];
```
**Fix:** Update frontend to map mentors array to display

### 3. User Status Field
**Issue:** Frontend doesn't use backend status
```typescript
// Backend
status: 'active' | 'pending' | 'rejected'

// Frontend
// Not defined
```
**Fix:** Update AuthUser type to include status

### 4. Enrollment Tracking
**Issue:** Frontend creates custom enrollment structure
```typescript
// Frontend
StudentEnrollmentRecord

// Backend (should query)
Course + Enrollment relation
```
**Fix:** Use backend Enrollment model

---

## 🔐 Security Issues Fixed with API Integration

### Current Issues:
1. ❌ Credentials stored in code (CRITICAL)
2. ❌ No JWT token management (CRITICAL)
3. ❌ No role verification (HIGH)
4. ❌ No request validation (HIGH)
5. ❌ All data modifiable on client (CRITICAL)

### Resolved by API Integration:
✅ Credentials handled securely on backend
✅ JWT tokens managed with expiration
✅ Role verification on every request
✅ Server-side validation of all inputs
✅ Data persisted securely in database

---

## ✅ Verification Checklist

After implementation, verify:

- [ ] All API calls return expected data
- [ ] JWT tokens properly stored and injected
- [ ] Authentication works end-to-end
- [ ] Courses display from API not localStorage
- [ ] Test submissions saved to backend
- [ ] Admin changes persisted to database
- [ ] Forum posts saved to database
- [ ] No console errors from mock data
- [ ] All pages functional without localStorage
- [ ] Logout properly clears JWT token

---

## 📞 Next Steps

1. **Immediate:** Create API client service layer
2. **Today:** Update authentication to use API
3. **This week:** Migrate all core features to API
4. **Next week:** Test all workflows end-to-end

---

## 📎 Related Documents

- `BACKEND_API_DOCUMENTATION.md` - Complete backend API reference
- `backend/README.md` - Backend setup guide
- `frontend/README.md` - Frontend setup guide

---

**End of Report**
