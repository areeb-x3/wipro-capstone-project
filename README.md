<div align="center">

# LearnHub - Wipro Capstone Project

A simple online platform where students can view available training courses and register for a course. Administrators can add, update and view courses. The objective is to build a small full-stack application using React for the frontend and Spring Boot Microservices for the backend and MySQL for Database

  [![Live Website](https://img.shields.io/badge/Deployment-Visit_Site-2ea44f?style=for-the-badge&logo=googlechrome&logoColor=white)](https://techhub-capstone-demo.vercel.app/)
  [![GitHub last commit](https://img.shields.io/github/last-commit/areeb-x3/wipro-capstone-project?style=for-the-badge&color=blue)](https://github.com/areeb-x3/wipro-capstone-project)
  [![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

</div>

## Preview

![Courses Page](./screenshots/courses.png)

More screenshots can be found in [Screenshots README.md](./screenshots/README.md)

## Documentation

Start at [Documentation Home](./docs/HOME.md)

## Architecture

| Component | Port | Database | Description |
| --- | --- | --- | --- |
| `frontend` | `5173` | — | React.js + React Router + Axios + FontAwesome |
| `backend/auth-service` | `8081` | `auth_db` | Registration, Login, JWT auth, `STUDENT`/`ADMIN` roles |
| `backend/course-service` | `8082` | `course_db` | Course CRUD and search |
| `backend/enrollment-service` | `8083` | `enrollment_db` | Student enrollments and duplicate checks |

## Prerequisites

- **Java 11+** and **Maven 3.8+**
- **MySQL 8.0+** (default credentials in `application.properties`: `root` / `root`, overridable via `DB_USER`, `DB_PASSWORD`, `DB_URL`)
- **Node.js 18+** and **npm**

## 1. Database Setup (MySQL)

Start MySQL and optionally run the initialization script to create the databases, tables, and sample courses:

```bash
mysql -u root -p < database/init.sql
```

*(Spring Boot services also have `createDatabaseIfNotExist=true` and `spring.jpa.hibernate.ddl-auto=update`, so tables are auto-created on startup.)*

## 2. Run Backend Microservices

Open three terminals and start each service:

```bash
# Terminal 1 - Auth Service (port 8081)
cd backend/auth-service
mvn spring-boot:run

# Terminal 2 - Course Service (port 8082)
cd backend/course-service
mvn spring-boot:run

# Terminal 3 - Enrollment Service (port 8083)
cd backend/enrollment-service
mvn spring-boot:run
```

## 3. Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The frontend is configured to connect to the live Spring Boot microservices (`USE_MOCK = false` by default in `frontend/src/api/config.js`).

## REST API Endpoints

- **Auth Service (`:8081`)**: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `GET /api/users/` (Admin)
- **Course Service (`:8082`)**: `GET /api/courses`, `GET /api/courses?search=...`, `GET /api/courses/{id}`, `POST /api/courses` (Admin), `PUT /api/courses/{id}` (Admin), `DELETE /api/courses/{id}` (Admin)
- **Enrollment Service (`:8083`)**: `POST /api/enrollments`, `GET /api/enrollments/student/{studentId}`, `GET /api/enrollments/check?studentId=&courseId=`
