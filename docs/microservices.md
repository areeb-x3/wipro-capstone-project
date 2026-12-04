# Backend Microservices & Database

The backend is built with **three independent Spring Boot 2.7 microservices** (Java 11+, Spring Data JPA, MySQL, JWT) communicating over HTTP/REST.

## Services Overview

| Service | Directory | Port | Database | Responsibility |
| --- | --- | --- | --- | --- |
| Auth Service | `backend/auth-service` | `8081` | `auth_db` | User registration, login, BCrypt hashing, JWT issuance, role handling (`STUDENT`, `ADMIN`) |
| Course Service | `backend/course-service` | `8082` | `course_db` | Course catalogue CRUD and keyword search |
| Enrollment Service | `backend/enrollment-service` | `8083` | `enrollment_db` | Student course enrollments, duplicate checks, inter-service course verification |

## Configuration & Environment Variables

Each service reads `src/main/resources/application.properties` with environment variable overrides:

| Property | Env Variable | Default |
| --- | --- | --- |
| `spring.datasource.url` | `DB_URL` | `jdbc:mysql://localhost:3306/<service_db>?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC` |
| `spring.datasource.username` | `DB_USER` | `root` |
| `spring.datasource.password` | `DB_PASSWORD` | `root` |
| `app.jwt.secret` | `JWT_SECRET` | `wipro-capstone-super-secret-key-change-me-0123456789` *(must be identical in all 3 services, min 32 chars)* |
| `app.jwt.expiration-ms` | — | `86400000` (24 hours) |
| `app.course-service-url` *(enrollment-service)* | `COURSE_SERVICE_URL` | `http://localhost:8082/api` |

## Database Schema (MySQL)

Initialized automatically via Hibernate (`spring.jpa.hibernate.ddl-auto=update`) or manually via `database/init.sql`:

- **`auth_db.users`**: `id`, `username`, `displayname`, `email` (unique), `password` (BCrypt), `role` (`STUDENT`/`ADMIN`), `phone`
- **`course_db.courses`**: `id`, `title`, `category`, `description`, `duration`, `trainer`, `fee`
- **`enrollment_db.enrollments`**: `id`, `student_id`, `course_id`, `enrollment_date`, `status` (unique constraint on `(student_id, course_id)`)

## Authentication, Authorization & CORS

- **JWT Bearer Token**: Issued by `auth-service` with claims `sub` (user ID), `email`, and `role`.
- **Protected Endpoints**: Require `Authorization: Bearer <token>` header.
- **Role Rules**:
  - `ADMIN` only: `POST/PUT/DELETE /api/courses`, `GET /api/users/`
  - `STUDENT` (owner) or `ADMIN`: `POST /api/enrollments`, `GET /api/enrollments/student/{studentId}`, `GET /api/enrollments/check`
- **CORS**: Enabled on `/api/**` for all origin patterns (`GET`, `POST`, `PUT`, `DELETE`, `OPTIONS`).

---
← [Docs Home](./HOME.md) | Next: [REST API Reference](./api.md) →
