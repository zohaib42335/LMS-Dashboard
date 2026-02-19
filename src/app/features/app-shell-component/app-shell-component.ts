import { Component, inject } from '@angular/core';
import { NavigationService } from '../../core/services/navigation-service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-app-shell-component',
  imports: [CommonModule, RouterModule],
  templateUrl: './app-shell-component.html',
  styleUrl: './app-shell-component.css',
})
export class AppShellComponent {
navService = inject(NavigationService);
}
