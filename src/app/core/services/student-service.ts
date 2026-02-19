import { computed, Injectable, signal } from '@angular/core';
import { Badge } from '../models/badge';
import { Deadline } from '../models/deadline';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  // Student profile data
  studentName = signal('Alex');
  enrolledCount = signal(5);
  completedCount = signal(2);
  
  // Badges data
  badges = signal<Badge[]>([
    { id: '1', name: 'Fast Learner', icon: 'lightning-charge', color: 'text-warning' },
    { id: '2', name: 'Angular Pro', icon: 'shield-check', color: 'text-primary' },
    { id: '3', name: '7 Day Streak', icon: 'fire', color: 'text-danger' }
  ]);

  // Deadlines
  deadlines = signal<Deadline[]>([
    { id: 1, title: 'Final Project', course: 'UX Design', dueDate: new Date('2026-02-20') },
    { id: 2, title: 'Signal Quiz', course: 'Angular 21', dueDate: new Date('2026-02-22') }
  ]);

  overallProgress = computed(() => 
    Math.round((this.completedCount() / this.enrolledCount()) * 100)
  );
  
}
