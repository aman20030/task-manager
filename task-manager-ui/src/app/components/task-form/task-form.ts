import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskFormComponent {

  private service = inject(TaskService);

  task: Task = {
    taskName: '',
    description: ''
  };

  addTask() {

  if (!this.task.taskName.trim()) {
    alert("Task Name is Required");
    return;
  }

  this.service.addTask(this.task).subscribe({

    next: () => {

      alert("Task Added Successfully");

      this.task = {
        taskName: '',
        description: ''
      };

      // Sirf table aur dashboard refresh karne ke liye
      window.location.reload();

    },

    error: (err) => {
      console.error(err);
      alert("Something went wrong");
    }

  });

}

}