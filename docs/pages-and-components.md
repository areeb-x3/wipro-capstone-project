# Frontend Pages & Components

## Shared Components

### `Navbar` (`src/components/Navbar.jsx`)
- Displays brand link (`LearnHub`), navigation links (`Courses`, `My Enrollments` for students, `Admin Panel` for admins), user badge with role, Light/Dark theme toggle, and Login/Register or Logout actions.
- Includes a responsive mobile menu toggle.

### `ProtectedRoute` (`src/components/ProtectedRoute.jsx`)
- Redirects unauthenticated users to `/login`.
- When `adminOnly` is `true`, redirects non-admin users to `/courses`.

---

## Pages & Form Validation

### `Login` (`src/pages/Login.jsx`)
- **Fields**: `email`, `password`
- **Validation**:
  - Valid email format required
  - Password required (minimum 6 characters)
- **Behavior**: Calls `login(form)` from `AuthContext`, displays success/error alerts, and redirects admins to `/admin/courses` or students to `/courses`.

### `Register` (`src/pages/Register.jsx`)
- **Fields**: `username`, `displayname`, `email`, `phone`, `password`, `role` (`STUDENT` or `ADMIN`)
- **Validation**:
  - `username`: minimum 3 characters
  - `displayname`: required
  - `email`: valid email format
  - `phone`: 10-digit numeric string
  - `password`: minimum 6 characters

### `CourseList` (`src/pages/CourseList.jsx`)
- Fetches all courses on mount via `courseApi.getAll()`.
- Supports live filtering by search keyword (title, category, trainer) and category dropdown.

### `CourseDetails` (`src/pages/CourseDetails.jsx`)
- Fetches course details via `courseApi.getById(id)`.
- For logged-in students, checks enrollment status via `enrollmentApi.check(user.id, id)`.
- Allows students to enroll via `enrollmentApi.enroll({ studentId, courseId })` with duplicate-enrollment handling and feedback alerts.

### `MyEnrollments` (`src/pages/MyEnrollments.jsx`)
- Fetches student enrollments (`enrollmentApi.getByStudent(user.id)`) and course list (`courseApi.getAll()`) in parallel and merges them to display enrollment date, status, and course details.

### `AdminCourses` (`src/pages/AdminCourses.jsx`)
- Full CRUD interface for administrators (`courseApi.create`, `courseApi.update`, `courseApi.remove`).
- **Validation**: Requires `title`, `category`, `trainer`, `duration`, positive numeric `fee`, and `description` (minimum 15 characters).

---
← [Architecture & Routing](./architecture.md) | [Docs Home](./HOME.md) | Next: [API Layer & Testing](./api-and-testing.md) →
