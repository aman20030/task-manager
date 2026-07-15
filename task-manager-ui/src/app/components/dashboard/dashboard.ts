import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TaskService } from '../../services/task.service';
import { Dashboard } from '../../models/dashboard.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  private service = inject(TaskService);

  dashboard: Dashboard = {
    totalTasks: 0,
    pendingTasks: 0,
    completedTasks: 0
  };

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {

    this.service.getDashboard().subscribe({

      next: (data) => {

        console.log("Dashboard Response :", data);

        this.dashboard = {
          totalTasks: data.totalTasks,
          pendingTasks: data.pendingTasks,
          completedTasks: data.completedTasks
        };

      },

      error: (err) => {

        console.error("Dashboard Error :", err);

      }

    });

  }

}