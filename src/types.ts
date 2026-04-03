import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export enum UserRole {
  STUDENT = 'student',
  TEACHER = 'teacher',
  ADMIN = 'admin'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  grade?: number;
  avatar: string;
  points?: number;
  email?: string;
  driveFolderId?: string;
  googleConnected?: boolean;
}

export interface Lesson {
  id: string;
  gradeId: number;
  title: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  category: 'lesson' | 'piano' | 'recorder' | 'melodica' | 'reading' | 'appreciation';
}

export interface Submission {
  id: string;
  studentId: string;
  lessonId: string;
  videoUrl: string;
  driveFileId?: string;
  driveViewLink?: string;
  score?: number;
  comment?: string;
  audioCommentUrl?: string;
  status: 'pending' | 'graded';
  date: string;
}

export interface Question {
  id: string;
  studentId: string;
  lessonId?: string;
  content: string;
  attachments: { type: 'image' | 'audio' | 'video'; url: string }[];
  replies: { userId: string; content: string; date: string; type: 'text' | 'audio' }[];
  status: 'open' | 'answered' | 'important';
  date: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'lesson' | 'reply' | 'grade' | 'update';
  isRead: boolean;
  date: string;
  link?: string;
}

export interface AppData {
  currentUser: User | null;
  grades: number[];
  lessons: Lesson[];
  submissions: Submission[];
  questions: Question[];
}
