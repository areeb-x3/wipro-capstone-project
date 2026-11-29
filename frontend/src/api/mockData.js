export const initialUsers = [
  {
    id: 1,
    username: 'admin',
    displayname: 'Platform Admin',
    email: 'admin@platform.com',
    password: 'password123',
    role: 'ADMIN',
    phone: '9876543210',
  },
  {
    id: 2,
    username: 'student1',
    displayname: 'Shreyansh Kori',
    email: 'student@platform.com',
    password: 'password123',
    role: 'STUDENT',
    phone: '9123456789',
  },
];

export const initialCourses = [
  {
    id: 1,
    title: 'Full Stack Java & Spring Boot',
    category: 'Backend',
    description: 'Build production-ready REST APIs and microservices using Java, Spring Boot, Spring Data JPA, and MySQL.',
    duration: '8 Weeks',
    trainer: 'Rajesh Sharma',
    fee: 4999,
  },
  {
    id: 2,
    title: 'Modern React JS Development',
    category: 'Frontend',
    description: 'Master components, hooks, React Router, state management, and API integration by building real-world apps.',
    duration: '6 Weeks',
    trainer: 'Priya Nair',
    fee: 3999,
  },
  {
    id: 3,
    title: 'MySQL & Database Design',
    category: 'Database',
    description: 'Learn relational database modeling, complex SQL queries, indexing, and optimization techniques.',
    duration: '4 Weeks',
    trainer: 'Amit Verma',
    fee: 2499,
  },
];

export const initialEnrollments = [
  {
    id: 1,
    studentId: 2,
    courseId: 1,
    enrollmentDate: '2026-11-20',
    status: 'ACTIVE',
  },
];