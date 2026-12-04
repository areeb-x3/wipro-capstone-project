# Backend REST API Reference

All services return JSON responses. Errors are formatted consistently via `ApiException.Handler` (`@RestControllerAdvice`):

```json
{ "message": "Course not found." }
```

---

## 1. Auth Service (`http://localhost:8081/api`)

| Method | Endpoint | Auth | Description | Status Codes |
| --- | --- | --- | --- | --- |
| `POST` | `/auth/register` | Public | Register a new `STUDENT` or `ADMIN` | `201`, `400`, `409` |
| `POST` | `/auth/login` | Public | Authenticate with email & password | `200`, `401` |
| `GET` | `/auth/me` | Bearer | Get current authenticated user profile | `200`, `401`, `404` |
| `GET` | `/users/` | Admin | List all registered users | `200`, `401`, `403` |

### `POST /api/auth/register`

**Request:**
```json
{
  "username": "student1",
  "displayname": "Student One",
  "email": "student1@example.com",
  "password": "password123",
  "phone": "9876543210",
  "role": "STUDENT"
}
```

**Response (`201 Created`):**
```json
{
  "token": "<jwt-token>",
  "user": {
    "id": 1,
    "username": "student1",
    "displayname": "Student One",
    "email": "student1@example.com",
    "role": "STUDENT",
    "phone": "9876543210"
  }
}
```

### `POST /api/auth/login`

**Request:**
```json
{
  "email": "student1@example.com",
  "password": "password123"
}
```

---

## 2. Course Service (`http://localhost:8082/api`)

| Method | Endpoint | Auth | Description | Status Codes |
| --- | --- | --- | --- | --- |
| `GET` | `/courses` | Public | List all courses (optional `?search=<keyword>`) | `200` |
| `GET` | `/courses/search` | Public | Search by title, category, or trainer (`?keyword=` or `?q=`) | `200` |
| `GET` | `/courses/{id}` | Public | Get a single course by ID | `200`, `404` |
| `POST` | `/courses` | Admin | Create a new course | `201`, `400`, `401`, `403` |
| `PUT` | `/courses/{id}` | Admin | Update an existing course | `200`, `400`, `401`, `403`, `404` |
| `DELETE` | `/courses/{id}` | Admin | Delete a course | `200`, `401`, `403`, `404` |

### `POST /api/courses` & `PUT /api/courses/{id}`

**Request:**
```json
{
  "title": "Spring Boot Microservices",
  "category": "Backend",
  "description": "Build production-ready microservices with Spring Boot and MySQL.",
  "duration": "6 Weeks",
  "trainer": "Rajesh Sharma",
  "fee": 4999
}
```

---

## 3. Enrollment Service (`http://localhost:8083/api`)

| Method | Endpoint | Auth | Description | Status Codes |
| --- | --- | --- | --- | --- |
| `POST` | `/enrollments` | Bearer | Enroll a student in a course (verifies course exists via Course Service) | `201`, `400`, `401`, `403`, `404`, `409`, `503` |
| `GET` | `/enrollments/student/{studentId}` | Bearer | List enrollments for a student | `200`, `401`, `403` |
| `GET` | `/enrollments/check?studentId=&courseId=` | Bearer | Check if a student is already enrolled (`{"enrolled": true/false}`) | `200`, `401`, `403` |

### `POST /api/enrollments`

**Request:**
```json
{
  "studentId": 1,
  "courseId": 10
}
```

---
← [Microservices & Database](./microservices.md) | [Docs Home](./HOME.md) | Next: [Backend Testing](./testing.md) →
