import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

type UserRole = 'student' | 'admin';

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export type RegistrationRecord = {
  id: string;
  name: string;
  email: string;
  phone: string;
  college: string;
  course: string;
  aadhaar: string;
  password: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
};

export type StudentEnrollmentRecord = {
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
};

type RegistrationInput = Omit<RegistrationRecord, 'id' | 'status' | 'createdAt'>;

type AuthResult = {
  ok: boolean;
  message: string;
};

type AuthContextType = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => AuthResult;
  logout: () => void;
  registerStudent: (payload: RegistrationInput) => AuthResult;
  purchaseCourseForRegisteredStudent: (payload: {
    email: string;
    courseId: string;
    courseTitle: string;
    sector: string;
    mode: string;
    duration: string;
    fee: string;
    mentor: string;
  }) => AuthResult;
  getStudentEnrollments: (studentEmail: string) => StudentEnrollmentRecord[];
};

const STORAGE_KEYS = {
  user: 'asap_user',
  registrations: 'asap_registrations',
  enrollments: 'asap_enrollments',
  lastRegisteredEmail: 'asap_last_registered_email',
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_EMAIL = 'admin@asapkerala.gov.in';
const ADMIN_PASSWORD = 'admin123';

const starterRegistrations: RegistrationRecord[] = [
  {
    id: 'reg-approved-1',
    name: 'Athira K',
    email: 'athira@student.asap',
    phone: '9895001001',
    college: 'CET Trivandrum',
    course: 'React Frontend Engineering',
    aadhaar: '123412341234',
    password: 'student123',
    status: 'approved',
    createdAt: '2026-04-20T09:15:00.000Z',
  },
  {
    id: 'reg-pending-1',
    name: 'Nikhil P',
    email: 'nikhil@student.asap',
    phone: '9895001002',
    college: 'Model Engineering College',
    course: 'AI & Machine Learning Developer',
    aadhaar: '123412341235',
    password: 'student123',
    status: 'pending',
    createdAt: '2026-04-22T11:30:00.000Z',
  },
];

const starterEnrollments: StudentEnrollmentRecord[] = [
  {
    id: 'ENR-1001',
    studentId: 'reg-approved-1',
    studentEmail: 'athira@student.asap',
    courseId: 'CRS-2001',
    courseTitle: 'Generative AI & Prompt Engineering',
    sector: 'IT-ITeS',
    mode: 'Blended',
    duration: '12 weeks / 150 hours',
    fee: 'Rs. 18,000',
    mentor: 'Dr. Sreelekha',
    purchasedAt: '2026-04-21T10:00:00.000Z',
  },
];

function loadRegistrations() {
  const raw = localStorage.getItem(STORAGE_KEYS.registrations);
  if (!raw) {
    localStorage.setItem(STORAGE_KEYS.registrations, JSON.stringify(starterRegistrations));
    return starterRegistrations;
  }

  try {
    return JSON.parse(raw) as RegistrationRecord[];
  } catch {
    localStorage.setItem(STORAGE_KEYS.registrations, JSON.stringify(starterRegistrations));
    return starterRegistrations;
  }
}

function saveRegistrations(records: RegistrationRecord[]) {
  localStorage.setItem(STORAGE_KEYS.registrations, JSON.stringify(records));
}

function loadEnrollments() {
  const raw = localStorage.getItem(STORAGE_KEYS.enrollments);
  if (!raw) {
    localStorage.setItem(STORAGE_KEYS.enrollments, JSON.stringify(starterEnrollments));
    return starterEnrollments;
  }

  try {
    return JSON.parse(raw) as StudentEnrollmentRecord[];
  } catch {
    localStorage.setItem(STORAGE_KEYS.enrollments, JSON.stringify(starterEnrollments));
    return starterEnrollments;
  }
}

function saveEnrollments(records: StudentEnrollmentRecord[]) {
  localStorage.setItem(STORAGE_KEYS.enrollments, JSON.stringify(records));
}

export function getRegistrationRecords() {
  return loadRegistrations();
}

export function updateRegistrationStatus(id: string, status: RegistrationRecord['status']) {
  const records = loadRegistrations().map((record) => (record.id === id ? { ...record, status } : record));
  saveRegistrations(records);
  return records;
}

export function getApprovedStudents() {
  return loadRegistrations().filter((record) => record.status === 'approved');
}

export function getStudentEnrollmentRecords() {
  return loadEnrollments();
}

export function getStudentEnrollmentsByEmail(studentEmail: string) {
  return loadEnrollments().filter((record) => record.studentEmail.toLowerCase() === studentEmail.toLowerCase());
}

export function getLastRegisteredEmail() {
  return localStorage.getItem(STORAGE_KEYS.lastRegisteredEmail) ?? '';
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem(STORAGE_KEYS.user);
    if (!savedUser) {
      return;
    }

    try {
      setUser(JSON.parse(savedUser) as AuthUser);
    } catch {
      localStorage.removeItem(STORAGE_KEYS.user);
    }
  }, []);

  useEffect(() => {
    loadRegistrations();
    loadEnrollments();
  }, []);

  const login = (email: string, password: string, role: UserRole): AuthResult => {
    if (role === 'admin') {
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        const adminUser: AuthUser = {
          id: 'admin-1',
          name: 'ASAP Kerala Admin',
          email,
          role: 'admin',
        };
        setUser(adminUser);
        localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(adminUser));
        return { ok: true, message: 'Admin login successful.' };
      }

      return { ok: false, message: 'Use the admin demo credentials shown on the page.' };
    }

    const approvedStudent = loadRegistrations().find(
      (record) => record.email.toLowerCase() === email.toLowerCase() && record.password === password,
    );

    if (!approvedStudent) {
      return { ok: false, message: 'Student account not found or password mismatch.' };
    }

    if (approvedStudent.status !== 'approved') {
      return { ok: false, message: `Your registration is currently ${approvedStudent.status}.` };
    }

    const studentEnrollments = getStudentEnrollmentsByEmail(approvedStudent.email);
    if (studentEnrollments.length === 0) {
      return { ok: false, message: 'Purchase a course first from the website, then log in to the student dashboard.' };
    }

    const studentUser: AuthUser = {
      id: approvedStudent.id,
      name: approvedStudent.name,
      email: approvedStudent.email,
      role: 'student',
    };
    setUser(studentUser);
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(studentUser));
    return { ok: true, message: 'Student login successful.' };
  };

  const registerStudent = (payload: RegistrationInput): AuthResult => {
    const records = loadRegistrations();
    const exists = records.some(
      (record) => record.email.toLowerCase() === payload.email.toLowerCase() || record.aadhaar === payload.aadhaar,
    );

    if (exists) {
      return { ok: false, message: 'A registration with this email or Aadhaar already exists.' };
    }

    const newRecord: RegistrationRecord = {
      ...payload,
      id: `reg-${Date.now()}`,
      status: 'approved',
      createdAt: new Date().toISOString(),
    };

    saveRegistrations([newRecord, ...records]);
    localStorage.setItem(STORAGE_KEYS.lastRegisteredEmail, newRecord.email);
    return { ok: true, message: 'Registration completed. You can now purchase a course from the website and then log in.' };
  };

  const purchaseCourseForRegisteredStudent: AuthContextType['purchaseCourseForRegisteredStudent'] = (payload) => {
    const registrations = loadRegistrations();
    const matchedStudent = registrations.find((record) => record.email.toLowerCase() === payload.email.toLowerCase());

    if (!matchedStudent) {
      return { ok: false, message: 'Register first with this email before purchasing a course.' };
    }

    const enrollments = loadEnrollments();
    const alreadyEnrolled = enrollments.some(
      (record) =>
        record.studentEmail.toLowerCase() === payload.email.toLowerCase() && record.courseId === payload.courseId,
    );

    if (alreadyEnrolled) {
      return { ok: false, message: 'This course is already purchased for the selected student email.' };
    }

    const enrollment: StudentEnrollmentRecord = {
      id: `ENR-${Date.now()}`,
      studentId: matchedStudent.id,
      studentEmail: matchedStudent.email,
      courseId: payload.courseId,
      courseTitle: payload.courseTitle,
      sector: payload.sector,
      mode: payload.mode,
      duration: payload.duration,
      fee: payload.fee,
      mentor: payload.mentor,
      purchasedAt: new Date().toISOString(),
    };

    saveEnrollments([enrollment, ...enrollments]);
    localStorage.setItem(STORAGE_KEYS.lastRegisteredEmail, matchedStudent.email);
    return { ok: true, message: `${payload.courseTitle} purchased successfully. You can now log in to the student dashboard.` };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEYS.user);
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
      registerStudent,
      purchaseCourseForRegisteredStudent,
      getStudentEnrollments: getStudentEnrollmentsByEmail,
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
