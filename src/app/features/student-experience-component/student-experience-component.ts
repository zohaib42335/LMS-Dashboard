import { Component, inject } from '@angular/core';
import { StudentService } from '../../core/services/student-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-experience-component',
  imports: [CommonModule],
  templateUrl: './student-experience-component.html',
  styleUrl: './student-experience-component.css',
})
export class StudentExperienceComponent {
  private studentService = inject(StudentService);
name = this.studentService.studentName;
  enrolledCount = this.studentService.enrolledCount;
  completedCount = this.studentService.completedCount;
  overallProgress = this.studentService.overallProgress;
  badges = this.studentService.badges;
  deadlines = this.studentService.deadlines;

  mockDownload() {
    alert('Generating your certificate... Your download will begin shortly!');
  }
}
