import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-bar-chart-component',
  imports: [CommonModule],
  templateUrl: './bar-chart-component.html',
  styleUrl: './bar-chart-component.css',
})
export class BarChartComponent {
     data = input<{label: string, value: number}[]>([]);
  maxValue = computed(() => Math.max(...this.data().map(d => d.value), 1));
}
