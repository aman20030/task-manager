import { Component } from '@angular/core';

import { DashboardComponent } from './components/dashboard/dashboard';
import { TaskFormComponent } from './components/task-form/task-form';
import { TaskListComponent } from './components/task-list/task-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    DashboardComponent,
    TaskFormComponent,
    TaskListComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}