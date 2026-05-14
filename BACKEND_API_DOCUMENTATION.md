# Backend API Documentation - ASAP Kerala LMS

Complete mapping of all backend routes, endpoints, and API specifications organized by resource type.

---

## Table of Contents

1. [Overview](#overview)
2. [Authentication & Middleware](#authentication--middleware)
3. [Data Models](#data-models)
4. [API Endpoints by Resource](#api-endpoints-by-resource)
   - [Authentication Routes](#authentication-routes)
   - [Courses Routes](#courses-routes)
   - [Tests Routes](#tests-routes)
   - [Assignments Routes](#assignments-routes)
   - [Forum & Doubts Routes](#forum--doubts-routes)
   - [Skill Coins Routes](#skill-coins-routes)
   - [Opportunities Routes (Internships & Placements)](#opportunities-routes-internships--placements)
   - [Admin Routes](#admin-routes)
5. [Error Handling](#error-handling)

---

## Overview

### Server Configuration
- **Port**: 5000 (default) or `process.env.PORT`
- **CORS Origin**: `http://localhost:5173` (default) or `process.env.CORS_ORIGIN`
- **API Base URL**: `http://localhost:5000/api`

### Route Structure
```
/api/auth           → Authentication endpoints
/api/courses        → Course management
/api/tests          → Test management
/api/admin          → Admin operations (includes assignments, rewards, attendance, stats)
/api/coins          → Skill coin wallet and rewards
/api/community      → Forum threads and doubts
/api/opportunities  → Internships and placements
/api/health         → Health check
```

---

## Authentication & Middleware

### Authentication Middleware (`authMiddleware`)
- **Purpose**: Validates JWT token from `Authorization` header
- **Token Format**: `Authorization: Bearer <token>`
- **JWT Secret**: `process.env.JWT_SECRET` or `'secret'`
- **Failure Response**: `401 Unauthorized` - "No token provided" or "Invalid token"

### Role-Based Access Control (`requireRole`)
- **Roles**: `'student'`, `'admin'`, `'trainer'`, `'mentor'`
- **Usage**: `requireRole('student')` or `requireRole('admin', 'trainer')`
- **Failure Response**: `403 Forbidden` - "Insufficient permissions"

### Special Middleware Functions
- **`adminOnly`**: Restricts to admin role only (403 Forbidden)
- **`studentOnly`**: Restricts to student role only (403 Forbidden)
- **`trainerMentorOnly`**: Restricts to trainer/mentor roles (403 Forbidden)

### Error Handler
- **Type**: Global middleware for centralized error handling
- **Custom Error Class**: `AppError(statusCode, message)`
- **Default Error Response**: `500 Internal Server Error`

---

## Data Models

### User Model
```typescript
{
  _id: ObjectId,
  name: string (required),
  email: string (required, unique, lowercase),
  password: string (hashed, required),
  phone: string (required),
  role: 'student' | 'admin' | 'trainer' | 'mentor' (default: 'student'),
  status: 'active' | 'inactive' | 'pending' (default: 'pending' for students),
  college?: string,
  profileImage?: string,
  specialization?: string (for mentors/trainers),
  createdAt: Date,
  updatedAt: Date
}
```

### Course Model
```typescript
{
  _id: ObjectId,
  title: string (required, unique),
  description: string (required),
  sector: string (required),
  mode: 'Online' | 'Offline' | 'Hybrid' (default: 'Online'),
  duration: string (required),
  fee: number (default: 0),
  mentors: ObjectId[] (ref: User),
  createdBy: ObjectId (ref: User),
  status: 'active' | 'inactive' | 'draft' (default: 'active'),
  nsqfLevel?: number,
  imageUrl?: string,
  createdAt: Date,
  updatedAt: Date
}
```

### Enrollment Model
```typescript
{
  _id: ObjectId,
  studentId: ObjectId (ref: User, required),
  courseId: ObjectId (ref: Course, required),
  status: 'enrolled' | 'completed' | 'dropped' | 'suspended' (default: 'enrolled'),
  enrolledAt: Date (default: now),
  completedAt?: Date,
  progress: number (0-100, default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

### Assignment Model
```typescript
{
  _id: ObjectId,
  courseId: ObjectId (ref: Course, required),
  title: string (required),
  description: string (required),
  maxMarks: number (required, default: 100),
  dueDate: Date (required),
  createdBy: ObjectId (ref: User),
  status: 'active' | 'archived' (default: 'active'),
  createdAt: Date,
  updatedAt: Date
}
```

### AssignmentSubmission Model
```typescript
{
  _id: ObjectId,
  assignmentId: ObjectId (ref: Assignment, required),
  studentId: ObjectId (ref: User, required),
  fileUrl: string (required),
  submittedAt: Date (default: now),
  marks?: number,
  feedback?: string,
  status: 'submitted' | 'under_review' | 'graded' (default: 'submitted'),
  createdAt: Date,
  updatedAt: Date
}
```

### Test Model
```typescript
{
  _id: ObjectId,
  courseId: ObjectId (ref: Course, required),
  title: string (required),
  subject: string (required),
  duration: number (minutes, required),
  totalMarks: number (default: 100),
  passingMarks: number (default: 40),
  questions: [
    {
      id: string,
      text: string,
      options: string[],
      correctAnswer: number,
      explanation: string
    }
  ],
  createdBy: ObjectId (ref: User),
  status: 'active' | 'archived' | 'draft' (default: 'active'),
  createdAt: Date,
  updatedAt: Date
}
```

### TestResult Model
```typescript
{
  _id: ObjectId,
  testId: ObjectId (ref: Test, required),
  studentId: ObjectId (ref: User, required),
  score: number (required),
  maxScore: number (required),
  correctAnswers: number (required),
  totalQuestions: number (required),
  rank?: number,
  passed: boolean (required),
  completedAt: Date (default: now),
  duration: number (seconds, required),
  coinsEarned: number (default: 0),
  certificateIssued: boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

### ForumThread Model
```typescript
{
  _id: ObjectId,
  title: string (required),
  content: string (required),
  category: string (required),
  createdBy: ObjectId (ref: User, required),
  replies: [
    {
      _id: ObjectId,
      userId: ObjectId (ref: User),
      content: string,
      createdAt: Date,
      updatedAt: Date
    }
  ],
  status: 'active' | 'resolved' | 'closed' (default: 'active'),
  replyCount: number (default: 0),
  viewCount: number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

### Doubt Model
```typescript
{
  _id: ObjectId,
  studentId: ObjectId (ref: User, required),
  assignmentId?: ObjectId (ref: Assignment),
  courseId: ObjectId (ref: Course, required),
  topic: string (required),
  question: string (required),
  priority: 'low' | 'medium' | 'high' | 'urgent' (default: 'medium'),
  assignedTo?: ObjectId (ref: User),
  reply?: string,
  status: 'open' | 'in_progress' | 'resolved' | 'pending' (default: 'open'),
  createdAt: Date,
  updatedAt: Date
}
```

### SkillCoin Model
```typescript
{
  _id: ObjectId,
  studentId: ObjectId (ref: User, required, unique),
  balance: number (default: 0, min: 0),
  createdAt: Date,
  updatedAt: Date
}
```

### CoinTransaction Model
```typescript
{
  _id: ObjectId,
  studentId: ObjectId (ref: User, required),
  amount: number (required),
  type: 'earn' | 'redeem' | 'transfer' (required),
  activity: string (required),
  source?: string (test, game, attendance, referral, manual),
  balanceAfter: number (required),
  createdAt: Date,
  updatedAt: Date
}
```

### Reward Model
```typescript
{
  _id: ObjectId,
  title: string (required),
  description: string (required),
  costInCoins: number (required),
  type: 'discount' | 'pass' | 'merchandise' | 'service' (required),
  value?: number (for discounts),
  quantity?: number,
  status: 'active' | 'inactive' (default: 'active'),
  createdAt: Date,
  updatedAt: Date
}
```

### RewardRedemption Model
```typescript
{
  _id: ObjectId,
  studentId: ObjectId (ref: User, required),
  rewardId: ObjectId (ref: Reward, required),
  coinsSpent: number (required),
  redeemedAt: Date (default: now),
  claimedAt?: Date,
  status: 'pending' | 'claimed' | 'expired' (default: 'pending'),
  createdAt: Date,
  updatedAt: Date
}
```

### Internship Model
```typescript
{
  _id: ObjectId,
  companyName: string (required),
  position: string (required),
  description: string (required),
  duration: string (required),
  stipend: number (default: 0),
  location: string (required),
  requirements: string[] (default: []),
  postedBy: ObjectId (ref: User, required),
  status: 'active' | 'closed' | 'filled' (default: 'active'),
  createdAt: Date,
  updatedAt: Date
}
```

### InternshipApplication Model
```typescript
{
  _id: ObjectId,
  internshipId: ObjectId (ref: Internship, required),
  studentId: ObjectId (ref: User, required),
  status: 'applied' | 'shortlisted' | 'selected' | 'rejected' | 'completed' (default: 'applied'),
  appliedAt: Date (default: now),
  completedAt?: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Placement Model
```typescript
{
  _id: ObjectId,
  companyName: string (required),
  position: string (required),
  description: string (required),
  salary: number (default: 0),
  location: string (required),
  requirements: string[] (default: []),
  postedBy: ObjectId (ref: User, required),
  status: 'active' | 'closed' | 'filled' (default: 'active'),
  createdAt: Date,
  updatedAt: Date
}
```

### PlacementApplication Model
```typescript
{
  _id: ObjectId,
  placementId: ObjectId (ref: Placement, required),
  studentId: ObjectId (ref: User, required),
  status: 'applied' | 'shortlisted' | 'interviewed' | 'offer_received' | 'rejected' (default: 'applied'),
  offerReceived?: boolean (default: false),
  offeredSalary?: number,
  appliedAt: Date (default: now),
  createdAt: Date,
  updatedAt: Date
}
```

### Attendance Model
```typescript
{
  _id: ObjectId,
  studentId: ObjectId (ref: User, required),
  courseId: ObjectId (ref: Course, required),
  date: Date (required),
  status: 'present' | 'absent' | 'late' (default: 'absent'),
  createdAt: Date,
  updatedAt: Date
}
```

---

## API Endpoints by Resource

### Authentication Routes

#### 1. User Registration
**Endpoint**: `POST /api/auth/register`

**Authentication**: None (Public)

**Request Body**:
```json
{
  "name": "string (required)",
  "email": "string (required, unique)",
  "password": "string (required)",
  "phone": "string (required)",
  "college": "string (optional)",
  "role": "string (optional, 'student' | 'admin' | 'trainer' | 'mentor', default: 'student')"
}
```

**Response** (201 Created):
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "ObjectId",
    "name": "string",
    "email": "string",
    "role": "string",
    "status": "string"
  },
  "token": "JWT token"
}
```

**Validations**:
- All required fields must be present
- Email must be unique (409 Conflict if exists)
- Password is hashed before storage
- Student role gets status 'pending', others get 'active'
- SkillCoin wallet created for students

**Error Responses**:
- `400 Bad Request`: Missing required fields
- `409 Conflict`: Email already registered
- `500 Internal Server Error`: Registration failed

---

#### 2. User Login
**Endpoint**: `POST /api/auth/login`

**Authentication**: None (Public)

**Request Body**:
```json
{
  "email": "string (required)",
  "password": "string (required)"
}
```

**Response** (200 OK):
```json
{
  "message": "Login successful",
  "user": {
    "id": "ObjectId",
    "name": "string",
    "email": "string",
    "role": "string",
    "status": "string",
    "college": "string"
  },
  "token": "JWT token"
}
```

**Validations**:
- Email and password must be provided
- Email is case-insensitive (lowercased)
- Password is compared with hashed value

**Error Responses**:
- `400 Bad Request`: Email or password missing
- `401 Unauthorized`: Invalid credentials (user not found or password mismatch)
- `500 Internal Server Error`: Login failed

---

#### 3. Get User Profile
**Endpoint**: `GET /api/auth/profile`

**Authentication**: Required (`authMiddleware`)

**Query Parameters**: None

**Response** (200 OK):
```json
{
  "user": {
    "_id": "ObjectId",
    "name": "string",
    "email": "string",
    "phone": "string",
    "role": "string",
    "status": "string",
    "college": "string",
    "profileImage": "string",
    "specialization": "string",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Note**: Password is excluded from response

**Error Responses**:
- `401 Unauthorized`: No valid token
- `404 Not Found`: User not found
- `500 Internal Server Error`: Failed to fetch profile

---

#### 4. Update User Profile
**Endpoint**: `PUT /api/auth/profile`

**Authentication**: Required (`authMiddleware`)

**Request Body**:
```json
{
  "name": "string (optional)",
  "phone": "string (optional)",
  "college": "string (optional)",
  "profileImage": "string (optional)"
}
```

**Response** (200 OK):
```json
{
  "message": "Profile updated",
  "user": {
    "_id": "ObjectId",
    "name": "string",
    "email": "string",
    "phone": "string",
    "college": "string",
    "profileImage": "string",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Error Responses**:
- `401 Unauthorized`: No valid token
- `404 Not Found`: User not found
- `500 Internal Server Error`: Failed to update profile

---

### Courses Routes

#### 1. Create Course
**Endpoint**: `POST /api/courses`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`

**Request Body**:
```json
{
  "title": "string (required, unique)",
  "description": "string (required)",
  "sector": "string (required)",
  "mode": "string (optional, 'Online' | 'Offline' | 'Hybrid', default: 'Online')",
  "duration": "string (required, e.g., '3 months')",
  "fee": "number (optional, default: 0)",
  "nsqfLevel": "number (optional)"
}
```

**Response** (201 Created):
```json
{
  "message": "Course created",
  "course": {
    "_id": "ObjectId",
    "title": "string",
    "description": "string",
    "sector": "string",
    "mode": "string",
    "duration": "string",
    "fee": "number",
    "mentors": [],
    "createdBy": "ObjectId",
    "status": "active",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Validations**:
- All required fields must be present
- Title must be unique (409 Conflict if exists)
- CreatedBy is set to authenticated user ID

**Error Responses**:
- `400 Bad Request`: Missing required fields
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not admin role
- `409 Conflict`: Duplicate course title
- `500 Internal Server Error`: Failed to create course

---

#### 2. Get All Courses
**Endpoint**: `GET /api/courses`

**Authentication**: None (Public)

**Query Parameters**:
- `page`: number (optional, default: 1)
- `limit`: number (optional, default: 10)
- `sector`: string (optional, filter by sector)

**Response** (200 OK):
```json
{
  "courses": [
    {
      "_id": "ObjectId",
      "title": "string",
      "description": "string",
      "sector": "string",
      "mode": "string",
      "duration": "string",
      "fee": "number",
      "mentors": [
        {
          "_id": "ObjectId",
          "name": "string",
          "specialization": "string"
        }
      ],
      "createdBy": {
        "_id": "ObjectId",
        "name": "string",
        "email": "string"
      },
      "status": "active",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ],
  "pagination": {
    "page": "number",
    "limit": "number",
    "total": "number",
    "pages": "number"
  }
}
```

**Filters**:
- Only active courses are returned
- Optional sector filter

**Error Responses**:
- `500 Internal Server Error`: Failed to fetch courses

---

#### 3. Get Course By ID
**Endpoint**: `GET /api/courses/:id`

**Authentication**: None (Public)

**Path Parameters**:
- `id`: ObjectId (Course ID)

**Response** (200 OK):
```json
{
  "course": {
    "_id": "ObjectId",
    "title": "string",
    "description": "string",
    "sector": "string",
    "mode": "string",
    "duration": "string",
    "fee": "number",
    "mentors": [
      {
        "_id": "ObjectId",
        "name": "string",
        "email": "string",
        "specialization": "string"
      }
    ],
    "createdBy": {
      "_id": "ObjectId",
      "name": "string",
      "email": "string"
    },
    "status": "string",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Error Responses**:
- `404 Not Found`: Course not found
- `500 Internal Server Error`: Failed to fetch course

---

#### 4. Update Course
**Endpoint**: `PUT /api/courses/:id`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`

**Path Parameters**:
- `id`: ObjectId (Course ID)

**Request Body**: Any course fields to update
```json
{
  "title": "string (optional)",
  "description": "string (optional)",
  "sector": "string (optional)",
  "mode": "string (optional)",
  "duration": "string (optional)",
  "fee": "number (optional)",
  "nsqfLevel": "number (optional)"
}
```

**Response** (200 OK):
```json
{
  "message": "Course updated",
  "course": {
    "_id": "ObjectId",
    "title": "string",
    "description": "string",
    "sector": "string",
    "mode": "string",
    "duration": "string",
    "fee": "number",
    "mentors": [],
    "createdBy": "ObjectId",
    "status": "string",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Authorization**: Only course creator (createdBy) can update

**Error Responses**:
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not authorized (not course creator)
- `404 Not Found`: Course not found
- `500 Internal Server Error`: Failed to update course

---

#### 5. Delete Course
**Endpoint**: `DELETE /api/courses/:id`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`

**Path Parameters**:
- `id`: ObjectId (Course ID)

**Response** (200 OK):
```json
{
  "message": "Course deleted"
}
```

**Authorization**: Only course creator (createdBy) can delete

**Error Responses**:
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not authorized (not course creator)
- `404 Not Found`: Course not found
- `500 Internal Server Error`: Failed to delete course

---

#### 6. Enroll in Course
**Endpoint**: `POST /api/courses/:id/enroll`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Path Parameters**:
- `id`: ObjectId (Course ID)

**Request Body**:
```json
{
  "courseId": "ObjectId (required)"
}
```

**Response** (201 Created):
```json
{
  "message": "Enrolled successfully",
  "enrollment": {
    "_id": "ObjectId",
    "studentId": "ObjectId",
    "courseId": {
      "_id": "ObjectId",
      "title": "string",
      "description": "string",
      "sector": "string",
      "duration": "string",
      "fee": "number"
    },
    "status": "enrolled",
    "enrolledAt": "Date",
    "progress": 0,
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Validations**:
- Course must exist
- Student cannot enroll twice in same course (409 Conflict if exists)

**Error Responses**:
- `400 Bad Request`: Course ID missing
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not student role
- `404 Not Found`: Course not found
- `409 Conflict`: Already enrolled in this course
- `500 Internal Server Error`: Failed to enroll

---

#### 7. Get Student Enrollments
**Endpoint**: `GET /api/courses/student/enrollments`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Query Parameters**: None

**Response** (200 OK):
```json
{
  "enrollments": [
    {
      "_id": "ObjectId",
      "studentId": "ObjectId",
      "courseId": {
        "_id": "ObjectId",
        "title": "string",
        "description": "string",
        "sector": "string",
        "duration": "string",
        "fee": "number",
        "status": "string"
      },
      "status": "enrolled",
      "enrolledAt": "Date",
      "progress": "number",
      "completedAt": "Date",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ]
}
```

**Sorting**: By enrolledAt descending (latest first)

**Error Responses**:
- `401 Unauthorized`: No valid token
- `500 Internal Server Error`: Failed to fetch enrollments

---

#### 8. Add Mentor to Course
**Endpoint**: `POST /api/courses/:id/add-mentor`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`

**Path Parameters**:
- `id`: ObjectId (Course ID)

**Request Body**:
```json
{
  "courseId": "ObjectId (required)",
  "mentorId": "ObjectId (required, User ID)"
}
```

**Response** (200 OK):
```json
{
  "message": "Mentor added to course",
  "course": {
    "_id": "ObjectId",
    "title": "string",
    "description": "string",
    "mentors": ["ObjectId"],
    "createdBy": "ObjectId",
    "status": "string",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Validations**:
- Course must exist
- Mentor is not added twice if already exists

**Error Responses**:
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not admin role
- `404 Not Found`: Course not found
- `500 Internal Server Error`: Failed to add mentor

---

### Tests Routes

#### 1. Create Test
**Endpoint**: `POST /api/tests`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`

**Request Body**:
```json
{
  "courseId": "ObjectId (required)",
  "title": "string (required)",
  "subject": "string (required)",
  "duration": "number (required, minutes)",
  "totalMarks": "number (optional, default: 100)",
  "passingMarks": "number (optional, default: 40)",
  "questions": [
    {
      "id": "string",
      "text": "string",
      "options": ["string"],
      "correctAnswer": "number",
      "explanation": "string"
    }
  ]
}
```

**Response** (201 Created):
```json
{
  "message": "Test created",
  "test": {
    "_id": "ObjectId",
    "courseId": "ObjectId",
    "title": "string",
    "subject": "string",
    "duration": "number",
    "totalMarks": "number",
    "passingMarks": "number",
    "questions": [],
    "createdBy": "ObjectId",
    "status": "active",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Validations**:
- All required fields must be present
- Course must exist
- CreatedBy is set to authenticated user ID

**Error Responses**:
- `400 Bad Request`: Missing required fields
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not admin role
- `500 Internal Server Error`: Failed to create test

---

#### 2. Get Tests by Course
**Endpoint**: `GET /api/tests/course/:courseId`

**Authentication**: None (Public)

**Path Parameters**:
- `courseId`: ObjectId

**Response** (200 OK):
```json
{
  "tests": [
    {
      "_id": "ObjectId",
      "courseId": "ObjectId",
      "title": "string",
      "subject": "string",
      "duration": "number",
      "totalMarks": "number",
      "passingMarks": "number",
      "createdBy": "ObjectId",
      "status": "active",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ]
}
```

**Note**: Questions are not included in response for security

**Error Responses**:
- `500 Internal Server Error`: Failed to fetch tests

---

#### 3. Get Test by ID
**Endpoint**: `GET /api/tests/:id`

**Authentication**: None (Public)

**Path Parameters**:
- `id`: ObjectId (Test ID)

**Response** (200 OK):
```json
{
  "test": {
    "_id": "ObjectId",
    "courseId": "ObjectId",
    "title": "string",
    "subject": "string",
    "duration": "number",
    "totalMarks": "number",
    "passingMarks": "number",
    "questions": [
      {
        "id": "string",
        "text": "string",
        "options": ["string"],
        "correctAnswer": "number",
        "explanation": "string"
      }
    ],
    "createdBy": "ObjectId",
    "status": "string",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Error Responses**:
- `404 Not Found`: Test not found
- `500 Internal Server Error`: Failed to fetch test

---

#### 4. Submit Test
**Endpoint**: `POST /api/tests/:id/submit`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Path Parameters**:
- `id`: ObjectId (Test ID)

**Request Body**:
```json
{
  "testId": "ObjectId (required)",
  "answers": [
    {
      "questionId": "string",
      "selectedOption": "number"
    }
  ],
  "timeSpent": "number (required, seconds)"
}
```

**Response** (201 Created):
```json
{
  "message": "Test submitted",
  "result": {
    "score": "number",
    "maxScore": "number",
    "passed": "boolean",
    "correctAnswers": "number",
    "totalQuestions": "number",
    "coinsEarned": "number"
  }
}
```

**Processing**:
- Calculates score based on correct answers
- Determines pass/fail based on passingMarks
- Calculates coins earned using `calculateCoinsForTest` helper
- Creates TestResult record
- Coins automatically earned and added to wallet

**Error Responses**:
- `400 Bad Request`: Missing required fields
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not student role
- `404 Not Found`: Test not found
- `500 Internal Server Error`: Failed to submit test

---

#### 5. Get Test Results
**Endpoint**: `GET /api/tests/student/results`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Query Parameters**: None

**Response** (200 OK):
```json
{
  "results": [
    {
      "_id": "ObjectId",
      "testId": {
        "_id": "ObjectId",
        "title": "string",
        "subject": "string"
      },
      "studentId": "ObjectId",
      "score": "number",
      "maxScore": "number",
      "correctAnswers": "number",
      "totalQuestions": "number",
      "rank": "number",
      "passed": "boolean",
      "completedAt": "Date",
      "duration": "number",
      "coinsEarned": "number",
      "certificateIssued": "boolean",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ]
}
```

**Sorting**: By completedAt descending (latest first)

**Error Responses**:
- `401 Unauthorized`: No valid token
- `500 Internal Server Error`: Failed to fetch results

---

#### 6. Get Leaderboard
**Endpoint**: `GET /api/tests/leaderboard`

**Authentication**: None (Public)

**Query Parameters**:
- `courseId`: ObjectId (optional, filter by course)
- `limit`: number (optional, default: 10)

**Response** (200 OK):
```json
{
  "leaderboard": [
    {
      "_id": "ObjectId (studentId)",
      "totalPoints": "number",
      "testsCompleted": "number",
      "student": {
        "_id": "ObjectId",
        "name": "string",
        "email": "string",
        "role": "string",
        "phone": "string",
        "college": "string",
        "createdAt": "Date"
      }
    }
  ]
}
```

**Processing**:
- Aggregates TestResult data by student
- Groups by studentId
- Sums coins earned (totalPoints)
- Counts completed tests
- Sorts by totalPoints descending
- Limits to specified count (default: 10)

**Error Responses**:
- `500 Internal Server Error`: Failed to fetch leaderboard

---

### Assignments Routes

#### 1. Create Assignment
**Endpoint**: `POST /api/admin/assignments`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`

**Request Body**:
```json
{
  "courseId": "ObjectId (required)",
  "title": "string (required)",
  "description": "string (required)",
  "maxMarks": "number (optional, default: 100)",
  "dueDate": "Date string (required, ISO format)"
}
```

**Response** (201 Created):
```json
{
  "message": "Assignment created",
  "assignment": {
    "_id": "ObjectId",
    "courseId": "ObjectId",
    "title": "string",
    "description": "string",
    "maxMarks": "number",
    "dueDate": "Date",
    "createdBy": "ObjectId",
    "status": "active",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Validations**:
- All required fields must be present
- CreatedBy is set to authenticated user ID
- dueDate is parsed to Date object

**Error Responses**:
- `400 Bad Request`: Missing required fields
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not admin role
- `500 Internal Server Error`: Failed to create assignment

---

#### 2. Get Assignments by Course
**Endpoint**: `GET /api/admin/assignments/course/:courseId`

**Authentication**: None (Public)

**Path Parameters**:
- `courseId`: ObjectId

**Response** (200 OK):
```json
{
  "assignments": [
    {
      "_id": "ObjectId",
      "courseId": "ObjectId",
      "title": "string",
      "description": "string",
      "maxMarks": "number",
      "dueDate": "Date",
      "createdBy": {
        "_id": "ObjectId",
        "name": "string",
        "email": "string"
      },
      "status": "active",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ]
}
```

**Sorting**: By dueDate ascending (earliest first)

**Filters**: Only active assignments

**Error Responses**:
- `500 Internal Server Error`: Failed to fetch assignments

---

#### 3. Submit Assignment
**Endpoint**: `POST /api/admin/assignments/submit`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Request Body**:
```json
{
  "assignmentId": "ObjectId (required)",
  "fileUrl": "string (required)"
}
```

**Response** (201 Created):
```json
{
  "message": "Assignment submitted",
  "submission": {
    "_id": "ObjectId",
    "assignmentId": "ObjectId",
    "studentId": "ObjectId",
    "fileUrl": "string",
    "submittedAt": "Date",
    "marks": null,
    "feedback": null,
    "status": "submitted",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Validations**:
- Assignment must exist
- Student cannot submit twice (409 Conflict if exists)
- fileUrl is required (file storage/URL)

**Error Responses**:
- `400 Bad Request`: Missing required fields
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not student role
- `404 Not Found`: Assignment not found
- `409 Conflict`: Already submitted
- `500 Internal Server Error`: Failed to submit assignment

---

#### 4. Get My Submissions
**Endpoint**: `GET /api/admin/assignments/my-submissions`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Query Parameters**: None

**Response** (200 OK):
```json
{
  "submissions": [
    {
      "_id": "ObjectId",
      "assignmentId": {
        "_id": "ObjectId",
        "title": "string",
        "description": "string",
        "maxMarks": "number",
        "dueDate": "Date"
      },
      "studentId": "ObjectId",
      "fileUrl": "string",
      "submittedAt": "Date",
      "marks": "number",
      "feedback": "string",
      "status": "submitted | under_review | graded",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ]
}
```

**Sorting**: By submittedAt descending (latest first)

**Error Responses**:
- `401 Unauthorized`: No valid token
- `500 Internal Server Error`: Failed to fetch submissions

---

#### 5. Grade Submission
**Endpoint**: `POST /api/admin/assignments/submissions/:submissionId/grade`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `trainer` or `mentor`

**Path Parameters**:
- `submissionId`: ObjectId (AssignmentSubmission ID)

**Request Body**:
```json
{
  "marks": "number (required, 0-maxMarks)",
  "feedback": "string (required)"
}
```

**Response** (200 OK):
```json
{
  "message": "Submission graded",
  "submission": {
    "_id": "ObjectId",
    "assignmentId": "ObjectId",
    "studentId": "ObjectId",
    "fileUrl": "string",
    "submittedAt": "Date",
    "marks": "number",
    "feedback": "string",
    "status": "graded",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Validations**:
- Marks and feedback are required
- Marks should be between 0 and assignment's maxMarks
- Status changes to 'graded'

**Error Responses**:
- `400 Bad Request`: Missing marks or feedback
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not trainer/mentor role
- `404 Not Found`: Submission not found
- `500 Internal Server Error`: Failed to grade submission

---

### Forum & Doubts Routes

#### 1. Create Forum Thread
**Endpoint**: `POST /api/community/threads`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Request Body**:
```json
{
  "title": "string (required)",
  "content": "string (required)",
  "category": "string (required)"
}
```

**Response** (201 Created):
```json
{
  "message": "Thread created",
  "thread": {
    "_id": "ObjectId",
    "title": "string",
    "content": "string",
    "category": "string",
    "createdBy": "ObjectId",
    "replies": [],
    "status": "active",
    "replyCount": 0,
    "viewCount": 0,
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Validations**:
- All required fields must be present
- CreatedBy is set to authenticated user ID

**Error Responses**:
- `400 Bad Request`: Missing required fields
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not student role
- `500 Internal Server Error`: Failed to create thread

---

#### 2. Get All Forum Threads
**Endpoint**: `GET /api/community/threads`

**Authentication**: None (Public)

**Query Parameters**:
- `category`: string (optional, filter by category)
- `page`: number (optional, default: 1)
- `limit`: number (optional, default: 10)

**Response** (200 OK):
```json
{
  "threads": [
    {
      "_id": "ObjectId",
      "title": "string",
      "content": "string",
      "category": "string",
      "createdBy": {
        "_id": "ObjectId",
        "name": "string",
        "email": "string"
      },
      "replies": [],
      "status": "active",
      "replyCount": "number",
      "viewCount": "number",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ],
  "pagination": {
    "page": "number",
    "limit": "number",
    "total": "number",
    "pages": "number"
  }
}
```

**Filters**:
- Only active threads
- Optional category filter

**Sorting**: By updatedAt descending (latest first)

**Error Responses**:
- `500 Internal Server Error`: Failed to fetch threads

---

#### 3. Get Forum Thread by ID
**Endpoint**: `GET /api/community/threads/:id`

**Authentication**: None (Public)

**Path Parameters**:
- `id`: ObjectId (Thread ID)

**Response** (200 OK):
```json
{
  "thread": {
    "_id": "ObjectId",
    "title": "string",
    "content": "string",
    "category": "string",
    "createdBy": {
      "_id": "ObjectId",
      "name": "string",
      "email": "string"
    },
    "replies": [
      {
        "_id": "ObjectId",
        "userId": "ObjectId",
        "content": "string",
        "createdAt": "Date",
        "updatedAt": "Date"
      }
    ],
    "status": "string",
    "replyCount": "number",
    "viewCount": "number",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Side Effect**: Increments viewCount by 1

**Error Responses**:
- `404 Not Found`: Thread not found
- `500 Internal Server Error`: Failed to fetch thread

---

#### 4. Add Reply to Thread
**Endpoint**: `POST /api/community/threads/:threadId/reply`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Path Parameters**:
- `threadId`: ObjectId

**Request Body**:
```json
{
  "content": "string (required)"
}
```

**Response** (200 OK):
```json
{
  "message": "Reply added",
  "thread": {
    "_id": "ObjectId",
    "title": "string",
    "content": "string",
    "category": "string",
    "createdBy": "ObjectId",
    "replies": [
      {
        "_id": "ObjectId",
        "userId": "ObjectId",
        "content": "string",
        "createdAt": "Date",
        "updatedAt": "Date"
      }
    ],
    "status": "string",
    "replyCount": "number",
    "viewCount": "number",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Processing**:
- Adds reply to thread's replies array
- Increments replyCount
- Sets userId to authenticated user
- Timestamps are automatically added

**Validations**:
- Content is required
- Thread must exist

**Error Responses**:
- `400 Bad Request`: Content missing
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not student role
- `404 Not Found`: Thread not found
- `500 Internal Server Error`: Failed to add reply

---

#### 5. Raise Doubt
**Endpoint**: `POST /api/community/doubts`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Request Body**:
```json
{
  "courseId": "ObjectId (required)",
  "topic": "string (required)",
  "question": "string (required)",
  "priority": "string (optional, 'low' | 'medium' | 'high' | 'urgent', default: 'medium')",
  "assignmentId": "ObjectId (optional)"
}
```

**Response** (201 Created):
```json
{
  "message": "Doubt raised",
  "doubt": {
    "_id": "ObjectId",
    "studentId": "ObjectId",
    "courseId": "ObjectId",
    "assignmentId": "ObjectId",
    "topic": "string",
    "question": "string",
    "priority": "string",
    "assignedTo": null,
    "reply": null,
    "status": "open",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Validations**:
- courseId, topic, and question are required
- StudentId is set to authenticated user
- Status defaults to 'open'

**Error Responses**:
- `400 Bad Request`: Missing required fields
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not student role
- `500 Internal Server Error`: Failed to raise doubt

---

#### 6. Get My Doubts
**Endpoint**: `GET /api/community/doubts`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Query Parameters**: None

**Response** (200 OK):
```json
{
  "doubts": [
    {
      "_id": "ObjectId",
      "studentId": "ObjectId",
      "courseId": {
        "_id": "ObjectId",
        "title": "string"
      },
      "assignmentId": "ObjectId",
      "topic": "string",
      "question": "string",
      "priority": "string",
      "assignedTo": {
        "_id": "ObjectId",
        "name": "string",
        "email": "string"
      },
      "reply": "string",
      "status": "string",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ]
}
```

**Sorting**: By createdAt descending (latest first)

**Error Responses**:
- `401 Unauthorized`: No valid token
- `500 Internal Server Error`: Failed to fetch doubts

---

#### 7. Reply to Doubt
**Endpoint**: `POST /api/community/doubts/:doubtId/reply`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `trainer` or `mentor`

**Path Parameters**:
- `doubtId`: ObjectId

**Request Body**:
```json
{
  "reply": "string (required)"
}
```

**Response** (200 OK):
```json
{
  "message": "Reply added",
  "doubt": {
    "_id": "ObjectId",
    "studentId": "ObjectId",
    "courseId": "ObjectId",
    "topic": "string",
    "question": "string",
    "priority": "string",
    "assignedTo": "ObjectId",
    "reply": "string",
    "status": "resolved",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Processing**:
- Sets reply content
- Status changes to 'resolved'
- AssignedTo is set to replying user (trainer/mentor)

**Validations**:
- Reply is required
- Doubt must exist

**Error Responses**:
- `400 Bad Request`: Reply missing
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not trainer/mentor role
- `404 Not Found`: Doubt not found
- `500 Internal Server Error`: Failed to reply

---

#### 8. Get Unresolved Doubts
**Endpoint**: `GET /api/community/doubts/unresolved`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`, `trainer`, or `mentor`

**Query Parameters**: None

**Response** (200 OK):
```json
{
  "doubts": [
    {
      "_id": "ObjectId",
      "studentId": {
        "_id": "ObjectId",
        "name": "string",
        "email": "string"
      },
      "courseId": {
        "_id": "ObjectId",
        "title": "string"
      },
      "topic": "string",
      "question": "string",
      "priority": "string",
      "assignedTo": "ObjectId",
      "reply": "string",
      "status": "open | in_progress",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ]
}
```

**Filters**: Only doubts with status 'open' or 'in_progress'

**Sorting**: By priority ascending (urgent first), then by createdAt ascending

**Error Responses**:
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not authorized
- `500 Internal Server Error`: Failed to fetch doubts

---

### Skill Coins Routes

#### 1. Get Wallet
**Endpoint**: `GET /api/coins/wallet`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Query Parameters**: None

**Response** (200 OK):
```json
{
  "wallet": {
    "_id": "ObjectId",
    "studentId": "ObjectId",
    "balance": "number",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Error Responses**:
- `401 Unauthorized`: No valid token
- `404 Not Found`: Wallet not found
- `500 Internal Server Error`: Failed to fetch wallet

---

#### 2. Add Coins (Admin)
**Endpoint**: `POST /api/coins/add`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`

**Request Body**:
```json
{
  "amount": "number (required, > 0)",
  "activity": "string (required, description of earning activity)",
  "source": "string (optional, e.g., 'manual', 'test', 'game', 'attendance')"
}
```

**Response** (200 OK):
```json
{
  "message": "Coins added",
  "wallet": {
    "balance": "number"
  },
  "transaction": {
    "_id": "ObjectId",
    "studentId": "ObjectId",
    "amount": "number",
    "type": "earn",
    "activity": "string",
    "source": "string",
    "balanceAfter": "number",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Processing**:
- Validates amount > 0
- Finds or creates wallet
- Increments balance
- Logs transaction

**Validations**:
- Amount must be positive
- Activity is required

**Error Responses**:
- `400 Bad Request`: Invalid coin amount or missing activity
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not admin role
- `500 Internal Server Error`: Failed to add coins

---

#### 3. Redeem Coins
**Endpoint**: `POST /api/coins/redeem`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Request Body**:
```json
{
  "rewardId": "ObjectId (required)"
}
```

**Response** (200 OK):
```json
{
  "message": "Reward redeemed",
  "wallet": {
    "balance": "number"
  },
  "redemption": {
    "_id": "ObjectId",
    "studentId": "ObjectId",
    "rewardId": "ObjectId",
    "coinsSpent": "number",
    "redeemedAt": "Date",
    "claimedAt": null,
    "status": "pending",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Processing**:
- Validates reward exists
- Checks sufficient coin balance
- Deducts coins from wallet
- Creates redemption record
- Logs transaction

**Validations**:
- Reward must exist
- Balance must be >= costInCoins (400 Insufficient coins)
- RewardId is required

**Error Responses**:
- `400 Bad Request`: Reward ID missing or insufficient coins
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not student role
- `404 Not Found`: Reward not found
- `500 Internal Server Error`: Failed to redeem reward

---

#### 4. Get Transactions
**Endpoint**: `GET /api/coins/transactions`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Query Parameters**:
- `page`: number (optional, default: 1)
- `limit`: number (optional, default: 20)

**Response** (200 OK):
```json
{
  "transactions": [
    {
      "_id": "ObjectId",
      "studentId": "ObjectId",
      "amount": "number",
      "type": "earn | redeem | transfer",
      "activity": "string",
      "source": "string",
      "balanceAfter": "number",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ],
  "pagination": {
    "page": "number",
    "limit": "number",
    "total": "number",
    "pages": "number"
  }
}
```

**Sorting**: By createdAt descending (latest first)

**Error Responses**:
- `401 Unauthorized`: No valid token
- `500 Internal Server Error`: Failed to fetch transactions

---

#### 5. Get All Rewards
**Endpoint**: `GET /api/coins/rewards`

**Authentication**: None (Public)

**Query Parameters**: None

**Response** (200 OK):
```json
{
  "rewards": [
    {
      "_id": "ObjectId",
      "title": "string",
      "description": "string",
      "costInCoins": "number",
      "type": "discount | pass | merchandise | service",
      "value": "number",
      "quantity": "number",
      "status": "active",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ]
}
```

**Filters**: Only active rewards

**Sorting**: By costInCoins ascending (cheapest first)

**Error Responses**:
- `500 Internal Server Error`: Failed to fetch rewards

---

#### 6. Get Redemption History
**Endpoint**: `GET /api/coins/redemptions`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Query Parameters**: None

**Response** (200 OK):
```json
{
  "redemptions": [
    {
      "_id": "ObjectId",
      "studentId": "ObjectId",
      "rewardId": {
        "_id": "ObjectId",
        "title": "string",
        "description": "string",
        "costInCoins": "number",
        "type": "string"
      },
      "coinsSpent": "number",
      "redeemedAt": "Date",
      "claimedAt": "Date",
      "status": "pending | claimed | expired",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ]
}
```

**Sorting**: By redeemedAt descending (latest first)

**Error Responses**:
- `401 Unauthorized`: No valid token
- `500 Internal Server Error`: Failed to fetch redemptions

---

### Opportunities Routes (Internships & Placements)

#### 1. Create Internship
**Endpoint**: `POST /api/opportunities/internships`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`

**Request Body**:
```json
{
  "companyName": "string (required)",
  "position": "string (required)",
  "description": "string (required)",
  "duration": "string (required, e.g., '6 months')",
  "stipend": "number (optional, default: 0)",
  "location": "string (required)",
  "requirements": ["string"] (optional)
}
```

**Response** (201 Created):
```json
{
  "message": "Internship posted",
  "internship": {
    "_id": "ObjectId",
    "companyName": "string",
    "position": "string",
    "description": "string",
    "duration": "string",
    "stipend": "number",
    "location": "string",
    "requirements": ["string"],
    "postedBy": "ObjectId",
    "status": "active",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Validations**:
- companyName, position, and description are required
- PostedBy is set to authenticated user ID

**Error Responses**:
- `400 Bad Request`: Missing required fields
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not admin role
- `500 Internal Server Error`: Failed to create internship

---

#### 2. Get All Internships
**Endpoint**: `GET /api/opportunities/internships`

**Authentication**: None (Public)

**Query Parameters**:
- `page`: number (optional, default: 1)
- `limit`: number (optional, default: 10)

**Response** (200 OK):
```json
{
  "internships": [
    {
      "_id": "ObjectId",
      "companyName": "string",
      "position": "string",
      "description": "string",
      "duration": "string",
      "stipend": "number",
      "location": "string",
      "requirements": ["string"],
      "postedBy": {
        "_id": "ObjectId",
        "name": "string",
        "email": "string"
      },
      "status": "active",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ],
  "pagination": {
    "page": "number",
    "limit": "number",
    "total": "number",
    "pages": "number"
  }
}
```

**Filters**: Only active internships

**Error Responses**:
- `500 Internal Server Error`: Failed to fetch internships

---

#### 3. Apply for Internship
**Endpoint**: `POST /api/opportunities/internships/apply`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Request Body**:
```json
{
  "internshipId": "ObjectId (required)"
}
```

**Response** (201 Created):
```json
{
  "message": "Application submitted",
  "application": {
    "_id": "ObjectId",
    "internshipId": "ObjectId",
    "studentId": "ObjectId",
    "status": "applied",
    "appliedAt": "Date",
    "completedAt": null,
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Validations**:
- InternshipId is required
- Internship must exist
- Student cannot apply twice (409 Conflict if exists)

**Error Responses**:
- `400 Bad Request`: Internship ID missing
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not student role
- `404 Not Found`: Internship not found
- `409 Conflict`: Already applied
- `500 Internal Server Error`: Failed to apply

---

#### 4. Get My Internship Applications
**Endpoint**: `GET /api/opportunities/internships/my-applications`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Query Parameters**: None

**Response** (200 OK):
```json
{
  "applications": [
    {
      "_id": "ObjectId",
      "internshipId": {
        "_id": "ObjectId",
        "companyName": "string",
        "position": "string",
        "description": "string",
        "duration": "string",
        "stipend": "number",
        "location": "string"
      },
      "studentId": "ObjectId",
      "status": "applied | shortlisted | selected | rejected | completed",
      "appliedAt": "Date",
      "completedAt": "Date",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ]
}
```

**Sorting**: By appliedAt descending (latest first)

**Error Responses**:
- `401 Unauthorized`: No valid token
- `500 Internal Server Error`: Failed to fetch applications

---

#### 5. Create Placement
**Endpoint**: `POST /api/opportunities/placements`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`

**Request Body**:
```json
{
  "companyName": "string (required)",
  "position": "string (required)",
  "description": "string (required)",
  "salary": "number (optional, default: 0)",
  "location": "string (required)",
  "requirements": ["string"] (optional)
}
```

**Response** (201 Created):
```json
{
  "message": "Placement posted",
  "placement": {
    "_id": "ObjectId",
    "companyName": "string",
    "position": "string",
    "description": "string",
    "salary": "number",
    "location": "string",
    "requirements": ["string"],
    "postedBy": "ObjectId",
    "status": "active",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Validations**:
- companyName, position, and description are required
- PostedBy is set to authenticated user ID

**Error Responses**:
- `400 Bad Request`: Missing required fields
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not admin role
- `500 Internal Server Error`: Failed to create placement

---

#### 6. Get All Placements
**Endpoint**: `GET /api/opportunities/placements`

**Authentication**: None (Public)

**Query Parameters**:
- `page`: number (optional, default: 1)
- `limit`: number (optional, default: 10)

**Response** (200 OK):
```json
{
  "placements": [
    {
      "_id": "ObjectId",
      "companyName": "string",
      "position": "string",
      "description": "string",
      "salary": "number",
      "location": "string",
      "requirements": ["string"],
      "postedBy": {
        "_id": "ObjectId",
        "name": "string",
        "email": "string"
      },
      "status": "active",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ],
  "pagination": {
    "page": "number",
    "limit": "number",
    "total": "number",
    "pages": "number"
  }
}
```

**Filters**: Only active placements

**Error Responses**:
- `500 Internal Server Error`: Failed to fetch placements

---

#### 7. Apply for Placement
**Endpoint**: `POST /api/opportunities/placements/apply`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Request Body**:
```json
{
  "placementId": "ObjectId (required)"
}
```

**Response** (201 Created):
```json
{
  "message": "Application submitted",
  "application": {
    "_id": "ObjectId",
    "placementId": "ObjectId",
    "studentId": "ObjectId",
    "status": "applied",
    "offerReceived": false,
    "offeredSalary": null,
    "appliedAt": "Date",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Validations**:
- PlacementId is required
- Placement must exist
- Student cannot apply twice (409 Conflict if exists)

**Error Responses**:
- `400 Bad Request`: Placement ID missing
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not student role
- `404 Not Found`: Placement not found
- `409 Conflict`: Already applied
- `500 Internal Server Error`: Failed to apply

---

#### 8. Get My Placement Applications
**Endpoint**: `GET /api/opportunities/placements/my-applications`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `student`

**Query Parameters**: None

**Response** (200 OK):
```json
{
  "applications": [
    {
      "_id": "ObjectId",
      "placementId": {
        "_id": "ObjectId",
        "companyName": "string",
        "position": "string",
        "description": "string",
        "salary": "number",
        "location": "string"
      },
      "studentId": "ObjectId",
      "status": "applied | shortlisted | interviewed | offer_received | rejected",
      "offerReceived": "boolean",
      "offeredSalary": "number",
      "appliedAt": "Date",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ]
}
```

**Sorting**: By appliedAt descending (latest first)

**Error Responses**:
- `401 Unauthorized`: No valid token
- `500 Internal Server Error`: Failed to fetch applications

---

### Admin Routes

#### 1. Get All Users
**Endpoint**: `GET /api/admin/users`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`

**Query Parameters**:
- `role`: string (optional, filter by role: 'student' | 'admin' | 'trainer' | 'mentor')
- `status`: string (optional, filter by status: 'active' | 'inactive' | 'pending')
- `page`: number (optional, default: 1)
- `limit`: number (optional, default: 20)

**Response** (200 OK):
```json
{
  "users": [
    {
      "_id": "ObjectId",
      "name": "string",
      "email": "string",
      "phone": "string",
      "role": "string",
      "status": "string",
      "college": "string",
      "profileImage": "string",
      "specialization": "string",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ],
  "pagination": {
    "page": "number",
    "limit": "number",
    "total": "number",
    "pages": "number"
  }
}
```

**Note**: Passwords are excluded from response

**Sorting**: By createdAt descending (latest first)

**Error Responses**:
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not admin role
- `500 Internal Server Error`: Failed to fetch users

---

#### 2. Update User Status
**Endpoint**: `PUT /api/admin/users/:userId/status`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`

**Path Parameters**:
- `userId`: ObjectId

**Request Body**:
```json
{
  "status": "string (required, 'active' | 'inactive' | 'pending')"
}
```

**Response** (200 OK):
```json
{
  "message": "User status updated",
  "user": {
    "_id": "ObjectId",
    "name": "string",
    "email": "string",
    "phone": "string",
    "role": "string",
    "status": "string",
    "college": "string",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Validations**:
- Status must be one of: 'active', 'inactive', 'pending'

**Error Responses**:
- `400 Bad Request`: Invalid status
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not admin role
- `404 Not Found`: User not found
- `500 Internal Server Error`: Failed to update user

---

#### 3. Create Reward
**Endpoint**: `POST /api/admin/rewards`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`

**Request Body**:
```json
{
  "title": "string (required)",
  "description": "string (required)",
  "costInCoins": "number (required)",
  "type": "string (required, 'discount' | 'pass' | 'merchandise' | 'service')",
  "value": "number (optional, for discount type)",
  "quantity": "number (optional)"
}
```

**Response** (201 Created):
```json
{
  "message": "Reward created",
  "reward": {
    "_id": "ObjectId",
    "title": "string",
    "description": "string",
    "costInCoins": "number",
    "type": "string",
    "value": "number",
    "quantity": "number",
    "status": "active",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Validations**:
- title, description, costInCoins, and type are required

**Error Responses**:
- `400 Bad Request`: Missing required fields
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not admin role
- `500 Internal Server Error`: Failed to create reward

---

#### 4. Update Reward
**Endpoint**: `PUT /api/admin/rewards/:rewardId`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`

**Path Parameters**:
- `rewardId`: ObjectId

**Request Body**: Any reward fields to update
```json
{
  "title": "string (optional)",
  "description": "string (optional)",
  "costInCoins": "number (optional)",
  "type": "string (optional)",
  "value": "number (optional)",
  "quantity": "number (optional)",
  "status": "string (optional)"
}
```

**Response** (200 OK):
```json
{
  "message": "Reward updated",
  "reward": {
    "_id": "ObjectId",
    "title": "string",
    "description": "string",
    "costInCoins": "number",
    "type": "string",
    "value": "number",
    "quantity": "number",
    "status": "string",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Error Responses**:
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not admin role
- `404 Not Found`: Reward not found
- `500 Internal Server Error`: Failed to update reward

---

#### 5. Mark Attendance
**Endpoint**: `POST /api/admin/attendance`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`

**Request Body**:
```json
{
  "studentId": "ObjectId (required)",
  "courseId": "ObjectId (required)",
  "status": "string (required, 'present' | 'absent' | 'late')",
  "date": "Date string (optional, default: today)"
}
```

**Response** (200 OK):
```json
{
  "message": "Attendance marked",
  "attendance": {
    "_id": "ObjectId",
    "studentId": "ObjectId",
    "courseId": "ObjectId",
    "date": "Date",
    "status": "string",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

**Processing**:
- Uses upsert to update or create attendance record
- Date is converted to dateString format
- Unique index on (studentId, courseId, date)

**Validations**:
- studentId, courseId, and status are required

**Error Responses**:
- `400 Bad Request`: Missing required fields
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not admin role
- `500 Internal Server Error`: Failed to mark attendance

---

#### 6. Get Attendance Report
**Endpoint**: `GET /api/admin/attendance`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`

**Query Parameters**:
- `courseId`: ObjectId (optional, filter by course)
- `studentId`: ObjectId (optional, filter by student)

**Response** (200 OK):
```json
{
  "attendance": [
    {
      "_id": "ObjectId",
      "studentId": {
        "_id": "ObjectId",
        "name": "string",
        "email": "string"
      },
      "courseId": {
        "_id": "ObjectId",
        "title": "string"
      },
      "date": "Date",
      "status": "present | absent | late",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ]
}
```

**Sorting**: By date descending (latest first)

**Filters**: Optional courseId and studentId filters

**Error Responses**:
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not admin role
- `500 Internal Server Error`: Failed to fetch attendance

---

#### 7. Get Admin Stats
**Endpoint**: `GET /api/admin/stats`

**Authentication**: Required (`authMiddleware`)

**Role Requirement**: `admin`

**Query Parameters**: None

**Response** (200 OK):
```json
{
  "stats": {
    "totalUsers": "number",
    "totalStudents": "number",
    "totalCourses": "number",
    "totalEnrollments": "number",
    "totalTests": "number",
    "totalTestResults": "number"
  }
}
```

**Processing**:
- Counts all users
- Counts users with role 'student'
- Counts active courses
- Counts all enrollments
- Counts all tests
- Counts all test results

**Error Responses**:
- `401 Unauthorized`: No valid token
- `403 Forbidden`: Not admin role
- `500 Internal Server Error`: Failed to fetch stats

---

### Health Check

#### Health Check Endpoint
**Endpoint**: `GET /api/health`

**Authentication**: None (Public)

**Query Parameters**: None

**Response** (200 OK):
```json
{
  "status": "Server is running"
}
```

**Purpose**: Simple health check to verify server is running

---

## Error Handling

### Global Error Handler
The application uses a global error handler middleware that catches all errors.

### Standard Error Response Format
```json
{
  "error": "Error message",
  "statusCode": "number (optional)"
}
```

### Common HTTP Status Codes

| Code | Meaning | When Used |
|------|---------|-----------|
| 200 | OK | Successful GET/PUT requests |
| 201 | Created | Successful POST requests (resource creation) |
| 400 | Bad Request | Missing/invalid required fields, validation errors |
| 401 | Unauthorized | No token provided or invalid token |
| 403 | Forbidden | User lacks required permissions/role |
| 404 | Not Found | Resource not found in database |
| 409 | Conflict | Duplicate entry (unique constraint violation) |
| 500 | Internal Server Error | Unexpected server errors |

### Validation Errors

#### Missing Required Fields (400)
```json
{
  "error": "Missing required fields"
}
```

#### Invalid Email (409)
```json
{
  "error": "Email already registered"
}
```

#### Insufficient Permissions (403)
```json
{
  "error": "Insufficient permissions"
}
```

#### Insufficient Coins (400)
```json
{
  "error": "Insufficient coins"
}
```

#### Duplicate Application (409)
```json
{
  "error": "Already applied"
}
```

---

## Summary Statistics

### Total Endpoints: 48

**By Resource Type**:
- Authentication: 4 endpoints
- Courses: 8 endpoints
- Tests: 6 endpoints
- Assignments: 5 endpoints
- Forum & Doubts: 8 endpoints
- Skill Coins: 6 endpoints
- Opportunities: 8 endpoints
- Admin: 7 endpoints
- Health Check: 1 endpoint

### Database Models: 18
- User
- Course
- Enrollment
- Assignment
- AssignmentSubmission
- Test
- TestResult
- ForumThread
- Doubt
- SkillCoin
- CoinTransaction
- Reward
- RewardRedemption
- Internship
- InternshipApplication
- Placement
- PlacementApplication
- Attendance
- Certificate (defined but not used in current routes)

### Authentication Methods
- JWT Token-based authentication
- Role-Based Access Control (RBAC)
- 4 User roles: student, admin, trainer, mentor

---

## Quick Reference: Endpoint Structure

All endpoints follow this pattern:

```
BASE_URL: http://localhost:5000/api
METHOD ROUTE
[AUTH REQUIREMENT] → [ROLE REQUIREMENT]
[REQUEST BODY/PARAMS]
→ [RESPONSE]
```

### Example
```
POST /courses
[✓ authMiddleware] → [requireRole('admin')]
{ title, description, sector, duration, ... }
→ 201 Created { message, course }
```

---

**Documentation Generated**: 2024
**Backend Version**: Node.js/Express with MongoDB/Mongoose
**Database**: MongoDB (connection configured in config/database.ts)
