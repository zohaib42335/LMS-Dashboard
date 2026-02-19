// course.model.ts
export interface Lesson {
  id: number;
  title: string;
  duration: string;
  completed: boolean;
}

export interface Course {
  id: number;
  title: string;
  instructor: string;
  category: 'Development' | 'Design' | 'Business';
  description: string;
  thumbnail: string;
  progress: number; // 0 to 100
  lessons: Lesson[];
}