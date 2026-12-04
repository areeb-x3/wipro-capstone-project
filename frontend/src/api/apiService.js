import axios from 'axios';
import { USE_MOCK, API_URLS } from './config';
import { initialUsers, initialCourses, initialEnrollments } from './mockData';

// Helpers to persist mock data in localStorage
const getMockData = (key, fallback) => {
  const saved = localStorage.getItem(key);
  if (saved) return JSON.parse(saved);
  localStorage.setItem(key, JSON.stringify(fallback));
  return fallback;
};

const saveMockData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// ================= AUTH SERVICE =================
export const authApi = {
  login: async ({ email, password }) => {
    if (USE_MOCK) {
      const users = getMockData('mock_users', initialUsers);
      const user = users.find((u) => u.email === email && u.password === password);
      if (!user) throw new Error('Invalid email or password.');
      const { password: _, ...safeUser } = user;
      return { token: `mock-jwt-${user.id}`, user: safeUser };
    }
    const res = await axios.post(`${API_URLS.AUTH_SERVICE}/auth/login`, { email, password });
    return res.data;
  },

  register: async (userData) => {
    if (USE_MOCK) {
      const users = getMockData('mock_users', initialUsers);
      if (users.some((u) => u.email === userData.email)) {
        throw new Error('An account with this email already exists.');
      }
      const newUser = {
        id: Date.now(),
        ...userData,
        role: userData.role || 'STUDENT',
      };
      users.push(newUser);
      saveMockData('mock_users', users);
      const { password: _, ...safeUser } = newUser;
      return { token: `mock-jwt-${newUser.id}`, user: safeUser };
    }
    const res = await axios.post(`${API_URLS.AUTH_SERVICE}/auth/register`, userData);
    return res.data;
  },

  getMe: async () => {
    if (USE_MOCK) {
      const savedUser = localStorage.getItem('user');
      return savedUser ? JSON.parse(savedUser) : null;
    }
    const res = await axios.get(`${API_URLS.AUTH_SERVICE}/auth/me`, {
      headers: getAuthHeader(),
    });
    return res.data;
  },

  getAllUsers: async () => {
    if (USE_MOCK) {
      return getMockData('mock_users', initialUsers).map(({ password: _, ...u }) => u);
    }
    const res = await axios.get(`${API_URLS.AUTH_SERVICE}/users/`, {
      headers: getAuthHeader(),
    });
    return res.data;
  },
};

// ================= COURSE SERVICE =================
export const courseApi = {
  getAll: async (search = '') => {
    if (USE_MOCK) {
      const courses = getMockData('mock_courses', initialCourses);
      if (!search.trim()) return courses;
      const q = search.trim().toLowerCase();
      return courses.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.trainer.toLowerCase().includes(q)
      );
    }
    const params = search.trim() ? { search: search.trim() } : {};
    const res = await axios.get(`${API_URLS.COURSE_SERVICE}/courses`, { params });
    return res.data;
  },

  getById: async (id) => {
    if (USE_MOCK) {
      const courses = getMockData('mock_courses', initialCourses);
      const course = courses.find((c) => String(c.id) === String(id));
      if (!course) throw new Error('Course not found.');
      return course;
    }
    const res = await axios.get(`${API_URLS.COURSE_SERVICE}/courses/${id}`);
    return res.data;
  },

  create: async (courseData) => {
    const payload = { ...courseData, fee: Number(courseData.fee) };
    if (USE_MOCK) {
      const courses = getMockData('mock_courses', initialCourses);
      const newCourse = { id: Date.now(), ...payload };
      courses.push(newCourse);
      saveMockData('mock_courses', courses);
      return newCourse;
    }
    const res = await axios.post(`${API_URLS.COURSE_SERVICE}/courses`, payload, {
      headers: getAuthHeader(),
    });
    return res.data;
  },

  update: async (id, courseData) => {
    const payload = { ...courseData, fee: Number(courseData.fee) };
    if (USE_MOCK) {
      const courses = getMockData('mock_courses', initialCourses);
      const updated = courses.map((c) =>
        String(c.id) === String(id) ? { ...c, ...payload } : c
      );
      saveMockData('mock_courses', updated);
      return updated.find((c) => String(c.id) === String(id));
    }
    const res = await axios.put(`${API_URLS.COURSE_SERVICE}/courses/${id}`, payload, {
      headers: getAuthHeader(),
    });
    return res.data;
  },

  remove: async (id) => {
    if (USE_MOCK) {
      const courses = getMockData('mock_courses', initialCourses);
      const filtered = courses.filter((c) => String(c.id) !== String(id));
      saveMockData('mock_courses', filtered);
      return { success: true };
    }
    const res = await axios.delete(`${API_URLS.COURSE_SERVICE}/courses/${id}`, {
      headers: getAuthHeader(),
    });
    return res.data;
  },
};

// ================= ENROLLMENT SERVICE =================
export const enrollmentApi = {
  getByStudent: async (studentId) => {
    if (USE_MOCK) {
      const enrollments = getMockData('mock_enrollments', initialEnrollments);
      return enrollments.filter((e) => String(e.studentId) === String(studentId));
    }
    const res = await axios.get(`${API_URLS.ENROLLMENT_SERVICE}/enrollments/student/${studentId}`, {
      headers: getAuthHeader(),
    });
    return res.data;
  },

  check: async (studentId, courseId) => {
    if (USE_MOCK) {
      const enrollments = getMockData('mock_enrollments', initialEnrollments);
      const enrolled = enrollments.some(
        (e) => String(e.studentId) === String(studentId) && String(e.courseId) === String(courseId)
      );
      return { enrolled };
    }
    const res = await axios.get(`${API_URLS.ENROLLMENT_SERVICE}/enrollments/check`, {
      params: { studentId, courseId },
      headers: getAuthHeader(),
    });
    return res.data;
  },

  enroll: async ({ studentId, courseId }) => {
    if (USE_MOCK) {
      const enrollments = getMockData('mock_enrollments', initialEnrollments);
      const exists = enrollments.some(
        (e) => String(e.studentId) === String(studentId) && String(e.courseId) === String(courseId)
      );
      if (exists) throw new Error('You are already enrolled in this course.');

      const newEnrollment = {
        id: Date.now(),
        studentId,
        courseId: Number(courseId),
        enrollmentDate: new Date().toISOString().split('T')[0],
        status: 'ACTIVE',
      };
      enrollments.push(newEnrollment);
      saveMockData('mock_enrollments', enrollments);
      return newEnrollment;
    }
    const res = await axios.post(
      `${API_URLS.ENROLLMENT_SERVICE}/enrollments`,
      { studentId, courseId: Number(courseId) },
      { headers: getAuthHeader() }
    );
    return res.data;
  },
};