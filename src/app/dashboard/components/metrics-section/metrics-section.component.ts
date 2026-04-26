import { Component } from '@angular/core';
import { MetricCardComponent } from '../metric-card/metric-card.component';

@Component({
  selector: 'app-metrics-section',
  standalone: true,
  imports: [MetricCardComponent],
  templateUrl: './metrics-section.component.html',
  styleUrl: './metrics-section.component.css'
})
export class MetricsSectionComponent {

}
