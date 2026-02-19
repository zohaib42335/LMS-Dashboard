import { Routes } from '@angular/router';
import { AnalyticsComponent } from './features/analytics-component/analytics-component';
import { CourseManagementComponent } from './features/course-management-component/course-management-component';
import { DashboardComponent } from './features/dashboard-component/dashboard-component';
import { CourseCreatorComponent } from './features/course-creator-component/course-creator-component';
export const routes: Routes = [
    {
    path: 'dashboard',component:DashboardComponent, pathMatch: 'full'
    
  },
  {path:'courses',component: CourseManagementComponent},
  {path:'analytics',component: AnalyticsComponent},
  {path:'creater',component: CourseCreatorComponent},
  // Redirect empty path to student dashboard
  { path: '', redirectTo: 'student-dashboard', pathMatch: 'full' }
];
