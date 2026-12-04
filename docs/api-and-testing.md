# Frontend API Layer & Testing

## API Configuration (`src/api/config.js`)

- **`USE_MOCK`**: Defaults to `false` (connects to live Spring Boot microservices). Set `VITE_USE_MOCK=true` in `.env` to fall back to `localStorage` mock data.
- **`API_URLS`**:
  - `AUTH_SERVICE`: `VITE_AUTH_API_URL` or `http://localhost:8081/api`
  - `COURSE_SERVICE`: `VITE_COURSE_API_URL` or `http://localhost:8082/api`
  - `ENROLLMENT_SERVICE`: `VITE_ENROLLMENT_API_URL` or `http://localhost:8083/api`

## API Service (`src/api/apiService.js`)

Automatically attaches `Authorization: Bearer <token>` from `localStorage` on protected requests:

| Group | Methods |
| --- | --- |
| `authApi` | `login({ email, password })`, `register(userData)`, `getMe()`, `getAllUsers()` |
| `courseApi` | `getAll(search)`, `getById(id)`, `create(courseData)`, `update(id, courseData)`, `remove(id)` |
| `enrollmentApi` | `getByStudent(studentId)`, `check(studentId, courseId)`, `enroll({ studentId, courseId })` |

---

## Frontend Testing (Vitest + React Testing Library)

Configured in `frontend/package.json` and `frontend/vite.config.js` using `jsdom`.

### `LoginPage.test.jsx` (`src/pages/LoginPage.test.jsx`)
- **Test Case**: `shows_validation_errors_on_empty_form`
  - Renders `<Login />` inside `<MemoryRouter>` with a mocked `AuthContext`.
  - Clicks the **Sign In** button with empty fields.
  - Asserts that `"Email is required."` and `"Password is required."` are rendered in the DOM.

## Running Frontend Commands

```bash
cd frontend
npm install
npm run dev     # Start dev server (http://localhost:5173)
npm test        # Run Vitest test suite
npm run build   # Production build
```

---
← [Pages & Components](./pages-and-components.md) | [Docs Home](./HOME.md)
