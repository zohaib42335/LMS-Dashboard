import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DashboardComponent } from "./features/dashboard-component/dashboard-component";
import { CourseManagementComponent } from "./features/course-management-component/course-management-component";
import { StudentExperienceComponent } from "./features/student-experience-component/student-experience-component";
import { Sidebar } from "./shared/sidebar/sidebar";
import { Navbar } from "./shared/navbar/navbar";
import { AppShellComponent } from "./features/app-shell-component/app-shell-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DashboardComponent, CourseManagementComponent, StudentExperienceComponent, Sidebar, Navbar, AppShellComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('LMS-Dashboard');
}
