// course.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { Course } from '../models/course';

@Injectable({ providedIn: 'root' })
export class CourseService {
  // Mock Data
  private coursesRaw = signal<Course[]>([
    {
      id: 1,
      title: 'Advanced Angular 21 Masterclass',
      instructor: 'Dr. Sarah Smith',
      category: 'Development',
      description: 'Master signals, zoneless change detection, and advanced patterns.',
      thumbnail: 'https://placehold.co/600x400/007bff/white?text=Angular',
      progress: 45,
      lessons: [
        { id: 101, title: 'Introduction to Signals', duration: '10:00', completed: true },
        { id: 102, title: 'Deep Dive: Effect & Computed', duration: '15:00', completed: false }
      ]
    },
    // ... add more courses here
  ]);

  searchTerm = signal('');
  selectedCourseId = signal<number | null>(null);

  // Filtered list using computed signals
  filteredCourses = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.coursesRaw().filter(c => 
      c.title.toLowerCase().includes(term) || 
      c.instructor.toLowerCase().includes(term)
    );
  });

  selectedCourse = computed(() => 
    this.coursesRaw().find(c => c.id === this.selectedCourseId()) ?? null
  );

  selectCourse(id: number) {
    this.selectedCourseId.set(id);
  }
}