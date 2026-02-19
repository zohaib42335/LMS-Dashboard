import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CourseService } from '../../core/services/course-service';

@Component({
  selector: 'app-course-management-component',
  imports: [CommonModule],
  templateUrl: './course-management-component.html',
  styleUrl: './course-management-component.css',
})
export class CourseManagementComponent {
    private courseService = inject(CourseService);

  courses = this.courseService.filteredCourses;
  selectedCourse = this.courseService.selectedCourse;

  updateSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.courseService.searchTerm.set(value);
  }

  selectCourse(id: number) {
    this.courseService.selectCourse(id);
  }
}
