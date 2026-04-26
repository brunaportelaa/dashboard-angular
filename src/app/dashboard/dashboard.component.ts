import { Component } from '@angular/core';
import { SidebarNavigationComponent } from './components/sidebar-navigation/sidebar-navigation.component';
import { DashboardHeaderComponent } from './components/dashboard-header/dashboard-header.component';
import { MetricsSectionComponent } from './components/metrics-section/metrics-section.component';
import { DashboardFiltersComponent } from './components/dashboard-filters/dashboard-filters.component';
import { OrdersTableComponent } from './components/orders-table/orders-table.component';
import { LoadingStateComponent } from './components/loading-state/loading-state.component';
import { EmptyStateComponent } from './components/empty-state/empty-state.component';
import { ErrorStateComponent } from './components/error-state/error-state.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    SidebarNavigationComponent,
    DashboardHeaderComponent,
    MetricsSectionComponent,
    DashboardFiltersComponent,
    OrdersTableComponent,
    LoadingStateComponent,
    EmptyStateComponent,
    ErrorStateComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})

export class DashboardComponent {

}
