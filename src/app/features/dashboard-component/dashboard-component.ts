import { Component, inject, signal } from '@angular/core';
import { DashboardService } from '../../core/services/dashboard-service';
import { CommonModule } from '@angular/common';
import { CourseManagementComponent } from "../course-management-component/course-management-component";
import { StudentExperienceComponent } from "../student-experience-component/student-experience-component";

@Component({
  selector: 'app-dashboard-component',
  imports: [CommonModule, CourseManagementComponent, StudentExperienceComponent],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.css',
})
export class DashboardComponent {
  private dashboardService = inject(DashboardService);

  // Accessing signals directly in the template
  dashboardData = this.dashboardService.stats;

  // Simple helper for progress bar colors
  getProgressBarClass(progress: number): string {
    if (progress > 75) return 'bg-success';
    if (progress > 50) return 'bg-info';
    return 'bg-warning';
  }

}
