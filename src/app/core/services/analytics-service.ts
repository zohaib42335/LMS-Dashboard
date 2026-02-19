import { computed, Injectable, signal } from '@angular/core';

export interface DailyMetric { 
  day: string; 
  hours: number; 
}
@Injectable({
  providedIn: 'root',
})
export class AnalyticsService {
  // KPI Signals
  totalCourses = signal(12);
  completedLessons = signal(148);
  learningHours = signal(42.5);

  // Weekly Activity (Last 7 days)
  weeklyProgress = signal<DailyMetric[]>([
    { day: 'Mon', hours: 2 }, { day: 'Tue', hours: 5 },
    { day: 'Wed', hours: 3 }, { day: 'Thu', hours: 8 },
    { day: 'Fri', hours: 4 }, { day: 'Sat', hours: 1 },
    { day: 'Sun', hours: 3 }
  ]);

  // Engagement Trend calculation (reusable for charts)
  maxHours = computed(() => Math.max(...this.weeklyProgress().map(d => d.hours)));
}
