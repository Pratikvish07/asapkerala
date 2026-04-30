import { featuredCourses, upcomingEvents } from './enhancedMockData';

export type AdminCourseRecord = {
  id: string;
  title: string;
  timeline: string;
  mentor: string;
  fee: string;
  sector: string;
  mode: 'Online' | 'Blended' | 'Offline';
  status: 'Draft' | 'Pending Approval' | 'Approved' | 'Rejected';
  demoVideo: string;
  description: string;
  imageUrl: string;
};

export type AdminEventRecord = {
  id: string;
  topic: string;
  description: string;
  price: string;
  imageUrl: string;
  date: string;
  time: string;
  location: string;
  type: string;
  status: 'Registration Open' | 'Limited Seats' | 'Coming Soon';
};

const STORAGE_KEYS = {
  courses: 'asap_admin_courses',
  events: 'asap_admin_events',
} as const;

function placeholderImage(label: string, accent: string) {
  return `https://placehold.co/1200x675/${accent}/FFFFFF?text=${encodeURIComponent(label)}`;
}

const defaultCourses: AdminCourseRecord[] = [
  {
    id: 'CRS-2001',
    title: 'Generative AI & Prompt Engineering',
    timeline: '12 weeks / 150 hours',
    mentor: 'Dr. Sreelekha',
    fee: 'Rs. 18,000',
    sector: 'IT-ITeS',
    mode: 'Blended',
    status: 'Approved',
    demoVideo: 'https://example.com/demo-gai',
    description: 'NCVET approved course on Gen AI fundamentals and prompt engineering.',
    imageUrl: placeholderImage('Generative AI', '165C3F'),
  },
  {
    id: 'CRS-2002',
    title: 'Full Stack Development with MERN',
    timeline: '24 weeks / 540 hours',
    mentor: 'Abin Jose',
    fee: 'Rs. 22,500',
    sector: 'IT-ITeS',
    mode: 'Online',
    status: 'Pending Approval',
    demoVideo: 'https://example.com/demo-mern',
    description: 'QP aligned full stack programme covering MongoDB, Express, React, Node.',
    imageUrl: placeholderImage('Full Stack MERN', '0F766E'),
  },
  {
    id: 'CRS-2003',
    title: 'Medical Coding & Billing Analyst',
    timeline: '16 weeks / 256 hours',
    mentor: 'Aparna Ravi',
    fee: 'Rs. 28,000',
    sector: 'Healthcare',
    mode: 'Online',
    status: 'Draft',
    demoVideo: '',
    description: 'NSQF level programme for healthcare coding and billing professionals.',
    imageUrl: placeholderImage('Medical Coding', '1D4ED8'),
  },
  {
    id: 'CRS-2004',
    title: 'Digital Marketing Executive',
    timeline: '8 weeks / 120 hours',
    mentor: 'Rema Nair',
    fee: 'Rs. 9,500',
    sector: 'Media',
    mode: 'Blended',
    status: 'Rejected',
    demoVideo: 'https://example.com/demo-dm',
    description: 'QP aligned digital marketing programme with live campaign projects.',
    imageUrl: placeholderImage('Digital Marketing', 'B45309'),
  },
];

const defaultEvents: AdminEventRecord[] = upcomingEvents.map((event, index) => ({
  id: `EVT-${3001 + index}`,
  topic: event.title,
  description: event.description,
  price: index % 2 === 0 ? 'Free' : 'Rs. 499',
  imageUrl: placeholderImage(event.title, index % 2 === 0 ? '165C3F' : 'B45309'),
  date: event.date,
  time: event.time,
  location: event.location,
  type: event.type,
  status: event.status as AdminEventRecord['status'],
}));

function safeLoad<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }

    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSave<T>(key: string, value: T) {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore persistence failures
  }
}

export function loadAdminCourses() {
  return safeLoad(STORAGE_KEYS.courses, defaultCourses);
}

export function saveAdminCourses(courses: AdminCourseRecord[]) {
  safeSave(STORAGE_KEYS.courses, courses);
}

export function loadAdminEvents() {
  return safeLoad(STORAGE_KEYS.events, defaultEvents);
}

export function saveAdminEvents(events: AdminEventRecord[]) {
  safeSave(STORAGE_KEYS.events, events);
}

export function loadPublicCourses() {
  const adminCourses = loadAdminCourses().filter((course) => course.status === 'Approved');

  if (adminCourses.length > 0) {
    return adminCourses.map((course) => ({
      id: course.id,
      title: course.title,
      mode: course.mode,
      duration: course.timeline,
      sector: course.sector,
      status: 'Open - Published',
      description: course.description,
      fee: course.fee,
      mentor: course.mentor,
      imageUrl: course.imageUrl || placeholderImage(course.title, '165C3F'),
    }));
  }

  return featuredCourses.map((course, index) => ({
    id: `DFT-CRS-${index + 1}`,
    ...course,
    description: 'ASAP Kerala public course catalogue entry.',
    fee: 'Contact ASAP Kerala',
    mentor: 'Assigned mentor',
    imageUrl: placeholderImage(course.title, '165C3F'),
  }));
}

export function loadPublicEvents() {
  const adminEvents = loadAdminEvents();

  if (adminEvents.length > 0) {
    return adminEvents.map((event) => ({
      id: event.id,
      title: event.topic,
      date: event.date,
      time: event.time,
      location: event.location,
      type: event.type,
      status: event.status,
      description: event.description,
      price: event.price,
      imageUrl: event.imageUrl || placeholderImage(event.topic, 'B45309'),
    }));
  }

  return upcomingEvents.map((event, index) => ({
    ...event,
    price: index % 2 === 0 ? 'Free' : 'Rs. 499',
    imageUrl: placeholderImage(event.title, index % 2 === 0 ? '165C3F' : 'B45309'),
  }));
}
