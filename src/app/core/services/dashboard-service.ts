import { computed, Injectable, signal } from '@angular/core';
import { DashboardStats } from '../models/DashboardStats';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  // Private signal for state
  private state = signal<DashboardStats>({
    totalCourses: 24,
    enrolledStudents: 1250,
    avgProgress: 78,
    recentActivity: [
      'New enrollment: "Advanced TypeScript"',
      'Course "Angular Signals" updated',
      'Student Jane Doe completed "CSS Grid"',
    ]
  });

  // Public read-only signals
  stats = computed(() => this.state());
  
  updateProgress(newVal: number) {
    this.state.update(s => ({ ...s, avgProgress: newVal }));
  }
  
}
