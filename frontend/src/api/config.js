// Defaults to live Spring Boot microservices; set VITE_USE_MOCK=true in .env to use local mock data
export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export const API_URLS = {
  AUTH_SERVICE: import.meta.env.VITE_AUTH_API_URL || 'http://localhost:8081/api',
  COURSE_SERVICE: import.meta.env.VITE_COURSE_API_URL || 'http://localhost:8082/api',
  ENROLLMENT_SERVICE: import.meta.env.VITE_ENROLLMENT_API_URL || 'http://localhost:8083/api',
};