# Quick Start: Frontend-Backend Integration Guide

**Time to implement: 2-3 weeks**  
**Difficulty: Medium**  
**Priority: CRITICAL**

---

## 🎯 Your Task

Connect the frontend to the backend API. The frontend currently uses **localStorage + mock data**. The backend has **48 fully-implemented API endpoints**. You need to bridge these.

---

## 📋 Step-by-Step Implementation

### **Week 1: Setup & Authentication**

#### Day 1-2: Create API Client

**Step 1.1: Create `src/services/api.ts`**

```typescript
class ApiClient {
  private baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

  private async request<T>(method: string, path: string, body?: any): Promise<T> {
    const headers: any = {
      'Content-Type': 'application/json',
    };

    // Add JWT token to every request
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
        localStorage.removeItem('asap_jwt_token');
        window.location.href = '/login';
      }
      const error = await response.json();
      throw new Error(error.error || 'API request failed');
    }

    return response.json();
  }

  // AUTH ENDPOINTS
  async login(email: string, password: string) {
    return this.request<{ user: any; token: string }>('POST', '/auth/login', {
      email,
      password,
    });
  }

  async register(data: any) {
    return this.request<{ user: any; token: string }>('POST', '/auth/register', data);
  }

  async getProfile() {
    return this.request<{ user: any }>('GET', '/auth/profile');
  }

  // COURSE ENDPOINTS
  async getCourses() {
    return this.request<{ courses: any[] }>('GET', '/courses');
  }

  async getCourse(id: string) {
    return this.request<{ course: any }>('GET', `/courses/${id}`);
  }

  async enrollCourse(courseId: string) {
    return this.request<any>('POST', `/courses/${courseId}/enroll`);
  }

  async getStudentEnrollments() {
    return this.request<{ courses: any[] }>('GET', '/courses/student/enrollments');
  }

  // TEST ENDPOINTS
  async getTests() {
    return this.request<{ tests: any[] }>('GET', '/tests');
  }

  async submitTest(testId: string, answers: any) {
    return this.request<any>('POST', `/tests/${testId}/submit`, { answers });
  }

  async getTestResult(testId: string) {
    return this.request<any>('GET', `/tests/${testId}/results`);
  }

  // Add more endpoints as needed...
}

export const apiClient = new ApiClient();
```

**Step 1.2: Update `.env.local`**

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

#### Day 3-5: Update Authentication

**Step 1.3: Update `AuthContext.tsx`**

**Remove these lines (68-69):**
```typescript
const ADMIN_EMAIL = 'admin@asapkerala.gov.in';
const ADMIN_PASSWORD = 'admin123';
```

**Remove these lines (73-94):**
```typescript
const starterRegistrations: RegistrationRecord[] = [
  // ... all the hardcoded test data
];
```

**Replace the `login` function (Lines 95-111):**
```typescript
// OLD
login: (email: string, password: string, role: UserRole) => AuthResult {
  // ... localStorage logic

// NEW
login: async (email: string, password: string): Promise<AuthResult> => {
  try {
    const { user, token } = await apiClient.login(email, password);
    localStorage.setItem('asap_jwt_token', token);
    setUser({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      college: user.college,
    });
    return { ok: true, message: 'Login successful' };
  } catch (error) {
    return { ok: false, message: (error as Error).message };
  }
},
```

**Replace the `registerStudent` function:**
```typescript
// OLD
registerStudent: (payload: RegistrationInput) => AuthResult {
  // ... localStorage logic

// NEW
registerStudent: async (payload: RegistrationInput): Promise<AuthResult> => {
  try {
    const { user, token } = await apiClient.register({
      name: payload.name,
      email: payload.email,
      password: payload.password,
      phone: payload.phone,
      college: payload.college,
    });
    localStorage.setItem('asap_jwt_token', token);
    setUser({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      college: user.college,
    });
    return { ok: true, message: 'Registration successful' };
  } catch (error) {
    return { ok: false, message: (error as Error).message };
  }
},
```

**Replace the `getStudentEnrollments` function:**
```typescript
// OLD
getStudentEnrollments: (studentEmail: string) => StudentEnrollmentRecord[] {
  // ... localStorage logic

// NEW
getStudentEnrollments: async (): Promise<StudentEnrollmentRecord[]> => {
  try {
    const { courses } = await apiClient.getStudentEnrollments();
    return courses;
  } catch (error) {
    return [];
  }
},
```

**Step 1.4: Update `Login.tsx`**

**Remove the role selection (Lines 33-34 and UI section around Line 155):**
```typescript
// REMOVE THIS:
const [role, setRole] = useState<'student' | 'admin'>('student');

// AND REMOVE THIS HTML SECTION:
<div className="space-y-2">
  <label className="text-sm font-semibold text-slate-700">User Type</label>
  <div className="grid grid-cols-2 gap-2">
    {/* ... role selection buttons */}
  </div>
</div>
```

**Remove demo credentials (Lines 15-28):**
```typescript
// REMOVE THIS:
const DEMO_CREDENTIALS = { ... };
```

**Update handleSubmit:**
```typescript
// OLD
const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  setIsLoading(true);
  setTimeout(() => {
    const result = login(email, password, role);
    // ...
  }, 600);
};

// NEW
const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  setIsLoading(true);
  
  try {
    const result = await login(email, password);
    if (!result.ok) {
      setError(result.message);
    } else {
      navigate('/student/dashboard'); // Will get role from user object
    }
  } catch (error) {
    setError('Login failed');
  } finally {
    setIsLoading(false);
  }
};
```

**Step 1.5: Update `Register.tsx`**

Update the `handleSubmit` function to call `apiClient.register()` instead of `registerStudent()` from context.

---

### **Week 2: Core Features**

#### Day 6-10: Connect Major Pages

**Step 2.1: Update `StudentCoursesPage.tsx`**

**Replace entire component:**

```typescript
import { useEffect, useState } from 'react';
import { apiClient } from '../../services/api';

export function StudentCoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await apiClient.getStudentEnrollments();
        setCourses(data.courses);
      } catch (error) {
        console.error('Failed to load courses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return <div>Loading courses...</div>;
  }

  if (courses.length === 0) {
    return <div>No courses enrolled. Explore our courses!</div>;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {courses.map((course) => (
        <div key={course.id} className="border rounded-lg p-6">
          <h3 className="text-lg font-bold">{course.title}</h3>
          <p className="text-sm text-gray-600">{course.description}</p>
          <div className="grid gap-3 sm:grid-cols-2 mt-4">
            <Mini label="Sector" value={course.sector} />
            <Mini label="Mode" value={course.mode} />
            <Mini label="Duration" value={course.duration} />
            <Mini label="Fee" value={`₹${course.fee?.toLocaleString('en-IN') || 0}`} />
          </div>
        </div>
      ))}
    </div>
  );
}
```

**Step 2.2: Update `AdminCoursesPage.tsx`**

Create/Update/Delete operations should call:
```typescript
await apiClient.request('POST', '/courses', courseData);
await apiClient.request('PUT', `/courses/${id}`, courseData);
await apiClient.request('DELETE', `/courses/${id}`);
```

**Step 2.3: Update `StudentTestPage.tsx`**

```typescript
useEffect(() => {
  const fetchTests = async () => {
    const data = await apiClient.getTests();
    setTests(data.tests);
  };
  fetchTests();
}, []);

const handleSubmitTest = async (testId: string, answers: any) => {
  const result = await apiClient.submitTest(testId, answers);
  // Show result, award coins, etc.
};
```

**Step 2.4: Update `StudentAssignmentPage.tsx`**

Similar pattern to tests - fetch assignments and submit.

**Step 2.5: Update `AdminUsersPage.tsx`**

```typescript
// Fetch users
const users = await apiClient.request('GET', '/admin/users');

// Approve user
await apiClient.request('POST', `/admin/users/${userId}/approve`);

// Reject user
await apiClient.request('DELETE', `/admin/users/${userId}`);
```

---

### **Week 3: Secondary Features**

#### Day 11-15: Complete Remaining Integrations

**Step 3.1: Update Forum, Placements, Coins, etc.**

Same pattern for each:
1. Fetch data on component load using `apiClient`
2. Call API on user actions (create, update, delete)
3. Update local state with response
4. Handle errors

---

## 🧪 Testing Checklist

After each step, verify:

- [ ] No console errors
- [ ] API calls appear in Network tab
- [ ] Data displays correctly
- [ ] Create/Update/Delete operations work
- [ ] Logout clears JWT token
- [ ] No localStorage data being read (except JWT)

---

## 🚨 Common Issues & Solutions

### Issue: "API call returns 401 Unauthorized"
**Solution:** Check that JWT token is being sent in Authorization header
```typescript
// In ApiClient, verify this line:
headers['Authorization'] = `Bearer ${token}`;
```

### Issue: "CORS error - No 'Access-Control-Allow-Origin' header"
**Solution:** Ensure backend CORS is configured (it should be in index.ts)
```typescript
// Backend should have:
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
```

### Issue: "Token not persisting after page refresh"
**Solution:** Verify localStorage key matches
```typescript
// Should be:
localStorage.getItem('asap_jwt_token')
localStorage.setItem('asap_jwt_token', token)
```

### Issue: "Old mock data still showing"
**Solution:** Ensure you're not reading from localStorage in component state
```typescript
// ❌ WRONG
const mockCourses = localStorage.getItem('asap_enrollments');

// ✅ CORRECT
const [courses, setCourses] = useState<any[]>([]);
useEffect(() => {
  // Fetch from API
}, []);
```

---

## 📊 Implementation Progress Tracker

Use this to track progress:

```
WEEK 1: Setup & Auth
  [ ] Create api.ts service
  [ ] Update .env with API_BASE_URL
  [ ] Update AuthContext.tsx
  [ ] Update Login.tsx
  [ ] Update Register.tsx

WEEK 2: Core Features
  [ ] StudentCoursesPage.tsx
  [ ] AdminCoursesPage.tsx
  [ ] StudentTestPage.tsx
  [ ] StudentAssignmentPage.tsx
  [ ] AdminUsersPage.tsx
  [ ] AdminEventsPage.tsx

WEEK 3: Secondary Features
  [ ] StudentForumPage.tsx
  [ ] StudentDoubtPage.tsx
  [ ] StudentCoinManagementPage.tsx
  [ ] StudentCompaniesPage.tsx
  [ ] StudentInternshipsPage.tsx
  [ ] MentorContext.tsx
  [ ] StudentDashboardPage.tsx

Testing & Cleanup
  [ ] No console errors
  [ ] All CRUD operations work
  [ ] No localStorage data being used
  [ ] Remove mock data fallbacks
  [ ] Test all user flows end-to-end
```

---

## 💡 Pro Tips

1. **Start with Auth** - Get login/registration working first, everything depends on JWT token
2. **Test as you go** - Don't implement everything then test
3. **Check Network tab** - Use browser DevTools to see API calls and responses
4. **Keep mocks as fallback** - During transition, you can keep mock data as temporary fallback
5. **Use TypeScript** - Define interfaces for API responses to catch errors early

---

## 📞 When Stuck

1. Check if backend server is running: `http://localhost:5000/api/health`
2. Verify JWT token is in localStorage after login
3. Check browser Network tab for API response errors
4. Check backend console for validation errors
5. Ensure .env variable is loaded: `console.log(import.meta.env.VITE_API_BASE_URL)`

---

**Good luck! You've got this! 🚀**
