package com.aman.task_manager.service;

import com.aman.task_manager.model.Dashboard;
import com.aman.task_manager.model.Task;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class TaskService {

    private final List<Task> tasks = new ArrayList<>();

    public TaskService() {

        tasks.add(new Task(
                1L,
                "Learn Angular",
                "Complete Angular Basics",
                "Pending",
                LocalDate.now()
        ));

        tasks.add(new Task(
                2L,
                "Learn Spring Boot",
                "REST API Practice",
                "Completed",
                LocalDate.now()
        ));

        tasks.add(new Task(
                3L,
                "Complete Assignment",
                "Company Assignment",
                "Pending",
                LocalDate.now()
        ));
    }

    // Get All Tasks
    public List<Task> getAllTasks() {
        return tasks;
    }

    // Create Task
    public Task createTask(Task task) {

        if (task.getTaskName() == null || task.getTaskName().trim().isEmpty()) {
            throw new IllegalArgumentException("Task Name is Required");
        }

        task.setId((long) (tasks.size() + 1));
        task.setStatus("Pending");
        task.setCreatedDate(LocalDate.now());

        tasks.add(task);

        return task;
    }

    // Complete Task
    public Task completeTask(Long id) {

        for (Task task : tasks) {

            if (task.getId().equals(id)) {

                task.setStatus("Completed");

                return task;
            }

        }

        return null;
    }

    // Delete Task
    public boolean deleteTask(Long id) {

        return tasks.removeIf(task -> task.getId().equals(id));

    }

    // Dashboard
    public Dashboard getDashboard() {

        int total = tasks.size();

        int pending = 0;

        int completed = 0;

        for (Task task : tasks) {

            if (task.getStatus().equalsIgnoreCase("Pending")) {

                pending++;

            } else {

                completed++;

            }

        }

        return new Dashboard(total, pending, completed);

    }

}