import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

export type Mentor = {
  id: string;
  name: string;
  email: string;
  specialization: string;
  type: 'Trainer' | 'Mentor';
  status: 'Active' | 'Inactive';
};

type MentorContextType = {
  mentors: Mentor[];
  addMentor: (mentor: Omit<Mentor, 'id'>) => void;
  updateMentor: (id: string, data: Partial<Mentor>) => void;
  deleteMentor: (id: string) => void;
  getActiveMentorNames: () => string[];
};

const MentorContext = createContext<MentorContextType | null>(null);

const defaultMentors: Mentor[] = [
  { id: 'MTR-1001', name: 'Dr. Sreelekha', email: 'sreelekha@asap.gov.in', specialization: 'Generative AI', type: 'Mentor', status: 'Active' },
  { id: 'MTR-1002', name: 'Abin Jose', email: 'abin.jose@asap.gov.in', specialization: 'Full Stack Development', type: 'Trainer', status: 'Active' },
  { id: 'MTR-1003', name: 'Aparna Ravi', email: 'aparna.ravi@asap.gov.in', specialization: 'Medical Coding', type: 'Mentor', status: 'Active' },
  { id: 'MTR-1004', name: 'Rema Nair', email: 'rema.nair@asap.gov.in', specialization: 'Digital Marketing', type: 'Trainer', status: 'Active' },
  { id: 'MTR-1005', name: 'Basil George', email: 'basil.george@asap.gov.in', specialization: 'Data Analytics', type: 'Mentor', status: 'Active' },
];

function loadMentors(): Mentor[] {
  try {
    const raw = localStorage.getItem('asap_mentors');
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return defaultMentors;
}

function saveMentors(mentors: Mentor[]) {
  try {
    localStorage.setItem('asap_mentors', JSON.stringify(mentors));
  } catch {
    // ignore
  }
}

export function MentorProvider({ children }: { children: ReactNode }) {
  const [mentors, setMentors] = useState<Mentor[]>(loadMentors);

  const addMentor = useCallback((mentor: Omit<Mentor, 'id'>) => {
    const newMentor: Mentor = { ...mentor, id: `MTR-${Math.floor(1000 + Math.random() * 9000)}` };
    setMentors((prev) => {
      const next = [...prev, newMentor];
      saveMentors(next);
      return next;
    });
  }, []);

  const updateMentor = useCallback((id: string, data: Partial<Mentor>) => {
    setMentors((prev) => {
      const next = prev.map((m) => (m.id === id ? { ...m, ...data } : m));
      saveMentors(next);
      return next;
    });
  }, []);

  const deleteMentor = useCallback((id: string) => {
    setMentors((prev) => {
      const next = prev.filter((m) => m.id !== id);
      saveMentors(next);
      return next;
    });
  }, []);

  const getActiveMentorNames = useCallback(() => {
    return mentors.filter((m) => m.status === 'Active').map((m) => m.name);
  }, [mentors]);

  return (
    <MentorContext.Provider value={{ mentors, addMentor, updateMentor, deleteMentor, getActiveMentorNames }}>
      {children}
    </MentorContext.Provider>
  );
}

export function useMentors() {
  const ctx = useContext(MentorContext);
  if (!ctx) throw new Error('useMentors must be used within MentorProvider');
  return ctx;
}

