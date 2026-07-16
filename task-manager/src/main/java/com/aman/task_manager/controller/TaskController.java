package com.aman.task_manager.controller;

import com.aman.task_manager.model.Dashboard;
import com.aman.task_manager.model.Task;
import com.aman.task_manager.service.TaskService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tasks")
@CrossOrigin(origins = {
        "http://localhost:4200",
        "https://stellar-basbousa-7abba3.netlify.app"
})
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    // GET ALL TASKS
    @GetMapping
    public List<Task> getAllTasks() {
        return taskService.getAllTasks();
    }

    // CREATE TASK
    @PostMapping
    public Task createTask(@RequestBody Task task) {
        return taskService.createTask(task);
    }

    // COMPLETE TASK
    @PutMapping("/{id}")
    public Task completeTask(@PathVariable Long id) {
        return taskService.completeTask(id);
    }

    // DELETE TASK
    @DeleteMapping("/{id}")
    public String deleteTask(@PathVariable Long id) {

        boolean deleted = taskService.deleteTask(id);

        if (deleted) {
            return "Task Deleted Successfully";
        }

        return "Task Not Found";
    }

    // DASHBOARD
    @GetMapping("/dashboard")
    public Dashboard getDashboard() {
        return taskService.getDashboard();
    }

}
