# Backend Testing

Each Spring Boot microservice includes `spring-boot-starter-test` (JUnit 5, Mockito, MockMvc, and Spring Test utilities).

## Test Suite Breakdown

### 1. Auth Service — `AuthControllerTest`
- **File**: `backend/auth-service/src/test/java/com/wipro/capstone/auth/AuthControllerTest.java`
- **Setup**: `@WebMvcTest(AuthController.class)` with `@MockBean` for `UserRepository` and `JwtUtil`
- **Test Cases**:
  - `register_success`: Verifies `POST /api/auth/register` returns `201 Created`, a JWT token, and user details.
  - `login_success`: Verifies `POST /api/auth/login` with valid credentials returns `200 OK` and a JWT token.
  - `login_wrongPassword_returns401`: Verifies `POST /api/auth/login` with an invalid password returns `401 Unauthorized`.

### 2. Course Service — `CourseControllerTest`
- **File**: `backend/course-service/src/test/java/com/wipro/capstone/course/CourseControllerTest.java`
- **Setup**: `@WebMvcTest(CourseController.class)` with `@MockBean` for `CourseRepository` and `JwtUtil`
- **Test Cases**:
  - `createCourse_asAdmin_returns201`: Verifies `POST /api/courses` with an admin Bearer token returns `201 Created`.
  - `getAllCourses_returnsList`: Verifies `GET /api/courses` returns `200 OK` and a JSON list of courses.
  - `getCourseById_notFound_returns404`: Verifies `GET /api/courses/99` returns `404 Not Found`.

### 3. Enrollment Service — `EnrollmentServiceTest`
- **File**: `backend/enrollment-service/src/test/java/com/wipro/capstone/enrollment/EnrollmentServiceTest.java`
- **Setup**: `@ExtendWith(MockitoExtension.class)` mocking `EnrollmentRepository`, `JwtUtil`, and `RestTemplate`
- **Test Cases**:
  - `enroll_success`: Verifies valid enrollment saves an `ACTIVE` enrollment record.
  - `enroll_duplicate_throwsException`: Verifies duplicate enrollment throws `ApiException` (`409 Conflict`).
  - `enroll_courseNotFound_throwsException`: Verifies enrolling in a non-existent course throws `ApiException` (`404 Not Found`).

## Running Backend Tests

```bash
cd backend/auth-service && mvn test
cd backend/course-service && mvn test
cd backend/enrollment-service && mvn test
```

---
← [REST API Reference](./api.md) | [Docs Home](./HOME.md)
