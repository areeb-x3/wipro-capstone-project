# Backend (Spring Boot 2.7, Java 11+, MySQL)
Three services: auth-service :8081, course-service :8082, enrollment-service :8083 (matches frontend/src/api/config.js).
Run each: `cd <service> && mvn spring-boot:run` (needs MySQL; env DB_URL, DB_USER, DB_PASSWORD, JWT_SECRET; same JWT_SECRET in all three).
Databases auto-created: auth_db, course_db, enrollment_db. Then set USE_MOCK=false in frontend/src/api/config.js.
Admin: register with "role":"ADMIN". Admin-only: POST/PUT/DELETE courses, GET /api/users.
Extra: GET /api/courses?search=x, GET /api/courses/search?keyword=x, GET /api/enrollments/check?studentId=&courseId=
