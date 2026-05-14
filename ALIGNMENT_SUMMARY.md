# ASAP Kerala LMS - Frontend-Backend Alignment Summary

**Project Status: ⚠️ CRITICAL - NOT INTEGRATED**

---

## 📊 Quick Stats

| Metric | Status |
|--------|--------|
| **Backend API Endpoints** | ✅ 48 Implemented |
| **Frontend API Integration** | ❌ 0% Complete |
| **Data Storage** | localStorage + Mock Data |
| **Authentication** | ❌ Hardcoded, Not JWT-based |
| **Database Connection** | ✅ MongoDB Connected (Backend) |
| **Files Requiring Changes** | 15 + 2 new files |
| **Estimated Implementation Time** | 2-3 weeks |
| **Difficulty Level** | Medium |
| **Priority** | CRITICAL (P0) |

---

## 🔴 Critical Issues Summary

### Issue Category: Authentication (CRITICAL - P0)
| Issue | Current | Required | Impact |
|-------|---------|----------|--------|
| Credentials Storage | Hardcoded in code | JWT tokens | Security risk |
| Login API | None | POST /api/auth/login | No real authentication |
| Token Management | Not used | JWT in localStorage | No session persistence |
| Register API | None | POST /api/auth/register | Can't create accounts |
| Role Detection | Manual selection UI | From user object | Better UX |

**Files Affected:** AuthContext.tsx, Login.tsx, Register.tsx

---

### Issue Category: Data Integration (CRITICAL - P0)
| Module | Current | Required | Status |
|--------|---------|----------|--------|
| Courses | localStorage | GET /api/courses | ❌ Not connected |
| Tests | mock data | GET /api/tests | ❌ Not connected |
| Assignments | mock data | GET /api/assignments | ❌ Not connected |
| Admin Users | localStorage | GET /api/admin/users | ❌ Not connected |
| Admin Courses | localStorage | POST/PUT/DELETE /api/courses | ❌ Not connected |
| Admin Events | localStorage | /api/admin/events | ❌ Not connected |

**Files Affected:** 15+ frontend pages

---

### Issue Category: Data Type Mismatches (HIGH - P1)
| Field | Frontend | Backend | Issue |
|-------|----------|---------|-------|
| course.fee | string | number | Type mismatch |
| course.mentor | string | array | Structure mismatch |
| user.status | not used | string | Missing field |
| user.college | not used | string | Missing field |
| Enrollments | custom model | Enrollment model | Schema mismatch |

---

## 📋 All Issues by File

### AuthContext.tsx
| Line(s) | Issue | Severity | Fix |
|---------|-------|----------|-----|
| 68-69 | Hardcoded admin credentials | CRITICAL | Remove |
| 73-94 | Starter test data | CRITICAL | Remove |
| 95-111 | Mock login function | CRITICAL | Call API |
| 155-180 | Mock register function | CRITICAL | Call API |
| 195-202 | Mock getStudentEnrollments | CRITICAL | Call API |
| N/A | No JWT token storage | CRITICAL | Add token field |

**Priority:** P0 - Do First  
**Time:** 2-3 hours

---

### Login.tsx
| Line(s) | Issue | Severity | Fix |
|---------|-------|----------|-----|
| 15-28 | Demo credentials stored | CRITICAL | Remove |
| 33-34 | Role selection in state | CRITICAL | Remove |
| 45-51 | applyDemoCredentials() | CRITICAL | Remove |
| 53-67 | Mock handleSubmit | CRITICAL | Call API |
| ~155 | Role selection UI | CRITICAL | Remove |

**Priority:** P0 - Do First  
**Time:** 1-2 hours

---

### Register.tsx
| Issue | Severity | Fix |
|-------|----------|-----|
| No API call in submit | CRITICAL | Call /api/auth/register |
| Stores to localStorage | CRITICAL | Let API handle |
| No JWT storage | CRITICAL | Store returned token |

**Priority:** P0 - Do First  
**Time:** 1 hour

---

### StudentCoursesPage.tsx
| Issue | Severity | Fix |
|-------|----------|-----|
| getStudentEnrollments() from mock | CRITICAL | Fetch from API |
| Uses mock fallback data | CRITICAL | Remove fallback |
| Fee field string vs number | HIGH | Convert to currency string |
| Mentor field mismatch | HIGH | Handle array of mentors |

**Priority:** P1  
**Time:** 1-2 hours

---

### StudentTestPage.tsx
| Issue | Severity | Fix |
|-------|----------|-----|
| No API integration | HIGH | Implement GET /api/tests |
| No submit endpoint | HIGH | Call POST /api/tests/:id/submit |
| Uses mock test data | HIGH | Fetch from API |
| No results tracking | HIGH | Call GET /api/tests/:id/results |

**Priority:** P1  
**Time:** 2-3 hours

---

### StudentAssignmentPage.tsx
| Issue | Severity | Fix |
|-------|----------|-----|
| No API integration | HIGH | Implement GET /api/assignments |
| No submission tracking | HIGH | POST /api/assignments/:id/submit |
| Uses mock data | HIGH | Fetch from API |

**Priority:** P1  
**Time:** 2-3 hours

---

### AdminCoursesPage.tsx
| Issue | Severity | Fix |
|-------|----------|-----|
| Create not calling API | HIGH | POST /api/courses |
| Update not calling API | HIGH | PUT /api/courses/:id |
| Delete not calling API | HIGH | DELETE /api/courses/:id |
| Uses mock course list | HIGH | GET /api/courses |

**Priority:** P1  
**Time:** 1-2 hours

---

### AdminUsersPage.tsx
| Issue | Severity | Fix |
|-------|----------|-----|
| No API integration | HIGH | GET /api/admin/users |
| Approve not calling API | HIGH | POST /api/admin/users/:id/approve |
| Delete not calling API | HIGH | DELETE /api/admin/users/:id |
| No persistence | HIGH | All changes to database |

**Priority:** P1  
**Time:** 1-2 hours

---

### AdminEventsPage.tsx
| Issue | Severity | Fix |
|-------|----------|-----|
| No API integration | HIGH | Full CRUD via API |
| Uses localStorage | HIGH | Fetch from database |

**Priority:** P1  
**Time:** 1-2 hours

---

### StudentForumPage.tsx
| Issue | Severity | Fix |
|-------|----------|-----|
| No API integration | MEDIUM | GET/POST /api/community/threads |
| Uses mock threads | MEDIUM | Fetch from API |
| No real replies | MEDIUM | POST /api/community/threads/:id/replies |

**Priority:** P2  
**Time:** 2 hours

---

### StudentDoubtPage.tsx
| Issue | Severity | Fix |
|-------|----------|-----|
| No API integration | MEDIUM | GET/POST /api/community/doubts |
| Uses mock data | MEDIUM | Fetch from API |

**Priority:** P2  
**Time:** 1-2 hours

---

### StudentCoinManagementPage.tsx
| Issue | Severity | Fix |
|-------|----------|-----|
| No API integration | MEDIUM | GET /api/coins/balance |
| No redeem endpoint | MEDIUM | POST /api/coins/redeem |
| No transaction history | MEDIUM | GET /api/coins/transactions |

**Priority:** P2  
**Time:** 1-2 hours

---

### StudentCompaniesPage.tsx & StudentInternshipsPage.tsx
| Issue | Severity | Fix |
|-------|----------|-----|
| No API integration | MEDIUM | GET /api/opportunities/* |
| No applications tracking | MEDIUM | POST /api/opportunities/:id/apply |
| Uses mock listings | MEDIUM | Fetch from API |

**Priority:** P2  
**Time:** 2-3 hours

---

### MentorContext.tsx
| Issue | Severity | Fix |
|-------|----------|-----|
| localStorage-based | MEDIUM | Make async, call API |
| No persistence | MEDIUM | Add/update/delete via API |
| Hardcoded defaults | MEDIUM | Fetch from API |

**Priority:** P2  
**Time:** 1 hour

---

### StudentDashboardPage.tsx
| Issue | Severity | Fix |
|-------|----------|-----|
| Aggregates mock data | MEDIUM | Fetch real stats from API |
| Hardcoded stats | MEDIUM | Compute from API data |

**Priority:** P2  
**Time:** 1-2 hours

---

## ✅ Files That Are Good (No Changes)
- StudentAiChatbotPage.tsx (only calls OpenAI API)
- All UI component files
- All layout component files
- mockData.ts (keep as reference)
- enhancedMockData.ts (keep as reference)

---

## 🆕 New Files to Create

### 1. src/services/api.ts
**Purpose:** Centralized API client  
**Size:** ~300 lines  
**Dependencies:** None  
**Priority:** P0 (Do First)

```
What to include:
- ApiClient class
- All 48 endpoint methods
- Error handling
- JWT token injection
- Base URL from .env
```

### 2. src/hooks/useApi.ts
**Purpose:** Reusable API call hook  
**Size:** ~50 lines  
**Dependencies:** React  
**Priority:** P1 (Nice to have)

```
What to include:
- Generic hook for API calls
- Loading state
- Error state
- Data state
- Execute function
```

---

## 🔧 Environment Changes Required

### .env or .env.local
```diff
+ VITE_API_BASE_URL=http://localhost:5000/api
+ VITE_JWT_STORAGE_KEY=asap_jwt_token
  VITE_OPENAI_API_KEY=sk-...
```

---

## 📊 Implementation Timeline

```
WEEK 1: Foundation (12-15 hours)
├─ Day 1-2: Create API client
├─ Day 3: Update AuthContext + Login + Register
└─ Day 4-5: Test authentication end-to-end

WEEK 2: Core (15-20 hours)
├─ Day 6-7: Connect student course pages
├─ Day 8-9: Connect test/assignment pages
├─ Day 10: Connect admin pages
└─ Day 11: Test all CRUD operations

WEEK 3: Secondary (10-15 hours)
├─ Day 12: Forum, Doubts, Coins
├─ Day 13: Opportunities, Dashboard
├─ Day 14: Mentor context, final touches
└─ Day 15: Full integration testing

Post-Release
├─ Remove mock data dependencies
├─ Performance optimization
└─ User acceptance testing
```

---

## 🎯 Success Criteria

✅ All items must be completed:

- [ ] No hardcoded credentials in frontend
- [ ] JWT token properly stored and injected
- [ ] All API endpoints called correctly
- [ ] No localStorage being used for business data
- [ ] All CRUD operations work end-to-end
- [ ] No console errors or warnings
- [ ] Authentication works across sessions
- [ ] Admin operations persist to database
- [ ] All pages display real data from API
- [ ] Student can enroll, submit tests, apply for jobs
- [ ] Admin can approve, manage courses, track stats

---

## 🚀 Next Immediate Actions

1. **Create api.ts service** (1-2 hours)
2. **Update AuthContext.tsx** (2-3 hours)
3. **Test login/register** (1 hour)
4. **Connect 2-3 student pages** (3-4 hours)
5. **Connect admin pages** (3-4 hours)

**Total for critical path: ~12-15 hours (1.5-2 days)**

---

## 📞 Reference Links

- **Alignment Report:** FRONTEND_BACKEND_ALIGNMENT_REPORT.md
- **Detailed Fixes:** DETAILED_FILE_ISSUES_AND_FIXES.md
- **Quick Start:** INTEGRATION_QUICK_START.md
- **Backend Docs:** backend/BACKEND_API_DOCUMENTATION.md
- **Backend Setup:** backend/README.md
- **Frontend Setup:** frontend/README.md

---

## ⚠️ Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Security - Hardcoded credentials | CRITICAL | Remove immediately |
| No JWT management | CRITICAL | Implement token system |
| Data inconsistency | HIGH | Use API as single source |
| Lost feature functionality | MEDIUM | Migrate page by page |
| User experience disruption | LOW | Test thoroughly before release |

---

**Status:** READY FOR IMPLEMENTATION  
**Last Updated:** May 1, 2026  
**Next Review:** After Week 1 implementation
