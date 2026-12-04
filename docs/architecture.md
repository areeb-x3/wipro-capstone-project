# Frontend Architecture, Routing & Contexts

The frontend is a **React.js (Vite)** single-page application using **React Router**, **Axios**, **FontAwesome icons**, and a responsive Light/Dark theme (defaulting to Light Theme, no blur effects).

## Directory Structure

```text
frontend/src/
├── api/
│   ├── config.js          # API base URLs & USE_MOCK toggle
│   ├── apiService.js      # Axios wrappers for Auth, Course, and Enrollment services
│   └── mockData.js        # Optional fallback data when VITE_USE_MOCK=true
├── components/
│   ├── Navbar.jsx         # Responsive navigation bar, role links, theme toggle, logout
│   ├── Navbar.css
│   └── ProtectedRoute.jsx # Route guard for authenticated and admin-only routes
├── context/
│   ├── AuthContext.jsx    # Global auth state, JWT persistence, /auth/me validation
│   └── ThemeContext.jsx   # Light/Dark theme state
├── pages/
│   ├── Login.jsx          # Login form with validation
│   ├── LoginPage.test.jsx # Vitest + Testing Library form validation test
│   ├── Register.jsx       # Registration form (STUDENT / ADMIN)
│   ├── CourseList.jsx     # Course catalogue with search & category filter
│   ├── CourseDetails.jsx  # Course details & enrollment action
│   ├── MyEnrollments.jsx  # Student's enrolled courses dashboard
│   ├── AdminCourses.jsx   # Admin CRUD panel for managing courses
│   └── Auth.css / Courses.css / AdminCourses.css
├── styles/
│   ├── variables.css      # CSS custom properties (color palette, spacing)
│   └── global.css         # Shared buttons, cards, forms, alerts, layout
├── App.jsx                # Route definitions & context providers
└── main.jsx               # React entry point (BrowserRouter)
```

## Routing (`src/App.jsx`)

| Path | Component | Access |
| --- | --- | --- |
| `/` | Redirects to `/courses` | Public |
| `/login` | `Login` | Public |
| `/register` | `Register` | Public |
| `/courses` | `CourseList` | Public |
| `/courses/:id` | `CourseDetails` | Public (enroll requires login) |
| `/my-enrollments` | `MyEnrollments` | Authenticated (`ProtectedRoute`) |
| `/admin/courses` | `AdminCourses` | Admin only (`ProtectedRoute adminOnly`) |

## Contexts & State Management

### `AuthContext` (`src/context/AuthContext.jsx`)
- Persists `token` and `user` in `localStorage`.
- On mount, validates the stored JWT via `authApi.getMe()` and clears stale tokens automatically.
- Exposes `{ user, login, register, logout, isAuthenticated, isAdmin }` via `useAuth()`.

### `ThemeContext` (`src/context/ThemeContext.jsx`)
- Manages light/dark mode and exposes `{ isDark, toggleTheme }` via `useTheme()`.

---
← [Docs Home](./HOME.md) | Next: [Pages & Components](./pages-and-components.md) →
