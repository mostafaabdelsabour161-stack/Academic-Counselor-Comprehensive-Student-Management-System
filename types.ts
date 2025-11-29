
export interface User {
  id: number;
  username: string;
  password?: string; // Store password for mock authentication
  role: string;
  school_id: number | null;
  schoolName?: string;
  schoolCode?: string;
}

export interface AuthResponse {
  token: string;
  user?: User;
  error?: string;
}

export interface SchoolSummary {
  id: number;
  name: string;
  schoolCode: string;
}

export interface CounselorProfile {
  fullName: string;
  jobNumber: string;
  phoneNumber: string;
  email: string;
  schoolName: string;
  schoolCode: string; // Requested: Code
  educationalOffice: string; // Requested: Educational Office
  academicCycle: string;
  academicYear: string;
  principalName: string;
  photo?: string; // Added field for profile picture
}

export interface CounselingSession {
  id?: number;
  title: string;
  date: string;
  type: 'individual' | 'group';
  summary: string;
  recommendations?: string;
  status?: 'implemented' | 'not_implemented';
}

export interface GuidanceProgram {
  id?: number;
  title: string;
  execution_date: string;
  objectives: string;
  target_group: string;
  performance_indicators?: string;
  status: 'completed' | 'ongoing';
  semester: '1' | '2' | '3';
}

export interface BehavioralCase {
  id?: number;
  problem: string;
  status: string;
  suggested_action: string;
  source?: 'student' | 'parent' | 'teacher';
  semester?: string;
}

export interface EmSATScore {
  subject: string;
  score: number;
  taken: boolean;
}

export interface UniversityRegistration {
  attended_intro_session: boolean;
  external_scholarship?: { country: string; university: string; major: string };
  internal_universities?: { university: string; major: string }[];
}

export interface CareerPath {
  interests: string;
  preferred_subjects: string;
  strengths: string;
  desired_major: string;
  volunteering_history: string;
}

export interface FollowUpPlan {
  week: string;
  task: string;
  note: string;
  responsible: string;
}

export interface Student {
  id: number;
  school_id: number; // Added field for data separation
  full_name: string;
  national_id: string;
  passport_no?: string;
  gender?: 'male' | 'female'; // New Field: Gender
  phone?: string;
  parent_phone?: string;
  grade?: string;
  class?: string;
  stream?: 'general' | 'advanced' | 'elite'; // New Field: Academic Stream
  email_student?: string;
  email_parent?: string;
  photo_path?: string;
  notes?: string;
  
  // Expanded Data from PDF
  sessions?: CounselingSession[];
  cases?: BehavioralCase[];
  programs?: GuidanceProgram[];
  followup_plan?: FollowUpPlan[];
  recommendations?: string;
  
  emsat_scores?: EmSATScore[];
  career_path?: CareerPath;
  university_registration?: UniversityRegistration;
  emergency_cases?: BehavioralCase[]; // Section 7
  workshops?: { title: string; date: string }[]; // Section 16
}

export interface DashboardStats {
  totalStudents: number;
  casesOpen: number;
  sessionsThisMonth: number;
  totalSchools?: number; // For Admin
  studentsAtRisk?: number;
  reportCounts?: Record<string, number>; // New field for report statistics
}

// Generic interface for all report items
export interface GenericReportItem {
  id: string;
  school_id?: number; // Added field for data separation
  studentIds?: number[]; // Linked Students IDs
  studentNames?: string[]; // Linked Student Names (for display cache)
  [key: string]: string | number | boolean | undefined | number[] | string[];
}
