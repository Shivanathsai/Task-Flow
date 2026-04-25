package com.taskflow.service;

import com.taskflow.model.Task;
import com.taskflow.model.User;
import com.taskflow.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;

    public List<Task> getAllTasks(User user) {
        return taskRepository.findByUserOrderByCreatedAtDesc(user);
    }

    public List<Task> getTasksByStatus(User user, Task.TaskStatus status) {
        return taskRepository.findByUserAndStatusOrderByCreatedAtDesc(user, status);
    }

    @Transactional
    public Task createTask(Task task, User user) {
        task.setUser(user);
        return taskRepository.save(task);
    }

    @Transactional
    public Task updateTask(Long id, Task updatedTask, User user) {
        Task task = getTaskByIdAndUser(id, user);
        task.setTitle(updatedTask.getTitle());
        task.setDescription(updatedTask.getDescription());
        task.setStatus(updatedTask.getStatus());
        task.setPriority(updatedTask.getPriority());
        task.setDueDate(updatedTask.getDueDate());
        task.setAssignedTo(updatedTask.getAssignedTo());
        return taskRepository.save(task);
    }

    @Transactional
    public Task updateStatus(Long id, Task.TaskStatus status, User user) {
        Task task = getTaskByIdAndUser(id, user);
        task.setStatus(status);
        return taskRepository.save(task);
    }

    @Transactional
    public void deleteTask(Long id, User user) {
        Task task = getTaskByIdAndUser(id, user);
        taskRepository.delete(task);
    }

    public Map<String, Object> getStats(User user) {
        Map<String, Object> stats = new HashMap<>();
        stats.put("total", taskRepository.countByUserAndStatus(user, Task.TaskStatus.TODO)
                + taskRepository.countByUserAndStatus(user, Task.TaskStatus.IN_PROGRESS)
                + taskRepository.countByUserAndStatus(user, Task.TaskStatus.DONE));
        stats.put("todo", taskRepository.countByUserAndStatus(user, Task.TaskStatus.TODO));
        stats.put("inProgress", taskRepository.countByUserAndStatus(user, Task.TaskStatus.IN_PROGRESS));
        stats.put("done", taskRepository.countByUserAndStatus(user, Task.TaskStatus.DONE));
        stats.put("overdue", taskRepository.countOverdueTasks(user));
        stats.put("highPriority", taskRepository.countByUserAndPriority(user, Task.Priority.HIGH)
                + taskRepository.countByUserAndPriority(user, Task.Priority.CRITICAL));
        return stats;
    }

    private Task getTaskByIdAndUser(Long id, User user) {
        return taskRepository.findById(id)
                .filter(t -> t.getUser().getId().equals(user.getId()))
                .orElseThrow(() -> new NoSuchElementException("Task not found: " + id));
    }
}
