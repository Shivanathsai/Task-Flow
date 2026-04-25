# TaskFlow — Full-Stack Collaborative Task Manager

A production-grade collaborative task management platform built with **Java Spring Boot** (backend) and **React** (frontend).

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java 17, Spring Boot 3, Spring Security, JWT |
| Database | PostgreSQL + Spring Data JPA |
| Frontend | React 18, Vite, CSS Modules |
| DevOps | Docker, Docker Compose, AWS ECS-ready |

## Features
- JWT-based authentication (register/login)
- Full CRUD for tasks with priority, status, due dates
- Kanban board (Todo → In Progress → Done)
- Real-time statistics dashboard
- RESTful API with Swagger docs

## Quick Start
```bash
# Start everything with Docker Compose
docker-compose up --build

# Backend runs on: http://localhost:8080
# Frontend runs on: http://localhost:5173
# Swagger UI:       http://localhost:8080/swagger-ui.html
```

## API Endpoints
```
POST   /api/auth/register     Register new user
POST   /api/auth/login        Login + get JWT token
GET    /api/tasks             Get all tasks
POST   /api/tasks             Create task
PUT    /api/tasks/{id}        Update task
DELETE /api/tasks/{id}        Delete task
GET    /api/tasks/stats       Dashboard statistics
PATCH  /api/tasks/{id}/status Update task status
```

## Project Structure
```
taskflow/
├── backend/                  Spring Boot application
│   └── src/main/java/com/taskflow/
│       ├── config/           CORS + Security config
│       ├── controller/       REST controllers
│       ├── model/            JPA entities
│       ├── repository/       Spring Data repositories
│       ├── service/          Business logic
│       └── security/         JWT utilities
├── frontend/                 React application
│   └── src/
│       ├── components/       UI components
│       ├── services/         API client
│       └── hooks/            Custom React hooks
└── docker-compose.yml
```
