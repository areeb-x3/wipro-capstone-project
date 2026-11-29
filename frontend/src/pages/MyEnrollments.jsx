import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCalendarDays,
  faCircleCheck,
  faBookOpen,
  faArrowRight,
  faCircleExclamation,
} from '@fortawesome/free-solid-svg-icons';
import { courseApi, enrollmentApi } from '../api/apiService';
import { useAuth } from '../context/AuthContext';
import './Courses.css';

export default function MyEnrollments() {
  const { user } = useAuth();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadEnrollments = async () => {
      try {
        const [enrollments, allCourses] = await Promise.all([
          enrollmentApi.getByStudent(user.id),
          courseApi.getAll(),
        ]);

        const merged = enrollments.map((enr) => {
          const course = allCourses.find((c) => String(c.id) === String(enr.courseId));
          return { ...enr, course };
        });

        setEnrolledCourses(merged);
      } catch (err) {
        setError('Could not load your enrollments.');
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) loadEnrollments();
  }, [user]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>My Enrollments</h1>
          <p>Courses you have registered for</p>
        </div>
        <Link to="/courses" className="btn btn-secondary">
          <FontAwesomeIcon icon={faBookOpen} />
          <span>Browse More Courses</span>
        </Link>
      </div>

      {error && (
        <div className="alert alert-danger">
          <FontAwesomeIcon icon={faCircleExclamation} />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <p>Loading your enrollments...</p>
      ) : enrolledCourses.length === 0 ? (
        <div className="card empty-state">
          <FontAwesomeIcon icon={faBookOpen} size="2x" />
          <p>You have not enrolled in any courses yet.</p>
          <Link to="/courses" className="btn btn-primary">
            Explore Courses
          </Link>
        </div>
      ) : (
        <div className="course-grid">
          {enrolledCourses.map((item) => (
            <div key={item.id} className="card course-card">
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.5rem',
                  }}
                >
                  <span className="category-badge" style={{ marginBottom: 0 }}>
                    {item.course?.category || 'Course'}
                  </span>
                  <span className="status-badge">
                    <FontAwesomeIcon icon={faCircleCheck} />
                    {item.status || 'ACTIVE'}
                  </span>
                </div>

                <h2>{item.course?.title || `Course #${item.courseId}`}</h2>
                {item.course?.trainer && (
                  <p className="course-desc">Trainer: {item.course.trainer}</p>
                )}
              </div>

              <div>
                <div className="course-meta">
                  <span>
                    <FontAwesomeIcon icon={faCalendarDays} />
                    Enrolled: {item.enrollmentDate}
                  </span>
                </div>

                {item.course && (
                  <div style={{ marginTop: '0.85rem' }}>
                    <Link
                      to={`/courses/${item.course.id}`}
                      className="btn btn-secondary"
                      style={{ width: '100%' }}
                    >
                      <span>View Course</span>
                      <FontAwesomeIcon icon={faArrowRight} />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}