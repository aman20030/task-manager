package com.aman.task_manager.model;

import java.time.LocalDate;

public class Task {

    private Long id;
    private String taskName;
    private String description;
    private String status;
    private LocalDate createdDate;

    public Task() {
    }

    public Task(Long id, String taskName, String description,
                String status, LocalDate createdDate) {
        this.id = id;
        this.taskName = taskName;
        this.description = description;
        this.status = status;
        this.createdDate = createdDate;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTaskName() {
        return taskName;
    }

    public void setTaskName(String taskName) {
        this.taskName = taskName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDate getCreatedDate() {
        return createdDate;
    }

    public void setCreatedDate(LocalDate createdDate) {
        this.createdDate = createdDate;
    }
}