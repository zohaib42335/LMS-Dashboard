import { Component, computed, inject } from '@angular/core';
import { AnalyticsService } from '../../core/services/analytics-service';
import { CommonModule } from '@angular/common';
import { BarChartComponent } from '../bar-chart-component/bar-chart-component';

@Component({
  selector: 'app-analytics-component',
  imports: [CommonModule, BarChartComponent],
  templateUrl: './analytics-component.html',
  styleUrl: './analytics-component.css',
})
export class AnalyticsComponent {
private analytics = inject(AnalyticsService);

  // Mapping Service data to Chart format
  chartData = computed(() => 
    this.analytics.weeklyProgress().map(d => ({ label: d.day, value: d.hours }))
  );

  kpis = computed(() => [
    { title: 'Total Courses', value: this.analytics.totalCourses(), icon: 'bi-journal-bookmark', color: 'text-primary', bg: 'bg-primary-subtle', trend: 70 },
    { title: 'Lessons Finished', value: this.analytics.completedLessons(), icon: 'bi-check-all', color: 'text-success', bg: 'bg-success-subtle', trend: 85 },
    { title: 'Learning Hours', value: this.analytics.learningHours() + 'h', icon: 'bi-clock-history', color: 'text-warning', bg: 'bg-warning-subtle', trend: 45 }
  ]);
}
