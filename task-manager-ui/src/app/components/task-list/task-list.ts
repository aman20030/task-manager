import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskListComponent implements OnInit {

  private service = inject(TaskService);

  tasks: Task[] = [];

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {

    this.service.getTasks().subscribe({

      next: (data) => {

        console.log("Task Response :", data);

        this.tasks = data;

      },

      error: (err) => {

        console.error("Task Error :", err);

      }

    });

  }

  completeTask(id?: number): void {

    if (id == null) return;

    this.service.completeTask(id).subscribe({

      next: () => {

        this.loadTasks();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  deleteTask(id?: number): void {

    if (id == null) return;

    this.service.deleteTask(id).subscribe({

      next: () => {

        this.loadTasks();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

}