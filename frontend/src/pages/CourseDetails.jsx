import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowLeft,
  faChalkboardUser,
  faClock,
  faTag,
  faCircleCheck,
  faCircleExclamation,
  faBookmark,
} from '@fortawesome/free-solid-svg-icons';
import { courseApi, enrollmentApi } from '../api/apiService';
import { useAuth } from '../context/AuthContext';
import './Courses.css';

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin } = useAuth();

  const [course, setCourse] = useState(null);
  const [alreadyEnrolled, setAlreadyEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const loadData = async () => {
      try {
        const courseData = await courseApi.getById(id);
        setCourse(courseData);

        if (isAuthenticated && !isAdmin && user?.id) {
          const enrollments = await enrollmentApi.getByStudent(user.id);
          const found = enrollments.some((e) => String(e.courseId) === String(id));
          setAlreadyEnrolled(found);
        }
      } catch (err) {
        setMessage({ type: 'danger', text: err.message || 'Course not found.' });
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id, isAuthenticated, isAdmin, user]);

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setEnrolling(true);
    setMessage({ type: '', text: '' });
    try {
      await enrollmentApi.enroll({ studentId: user.id, courseId: course.id });
      setAlreadyEnrolled(true);
      setMessage({
        type: 'success',
        text: 'Successfully enrolled! You can view this course in My Enrollments.',
      });
    } catch (err) {
      setMessage({
        type: 'danger',
        text: err.response?.data?.message || err.message || 'Enrollment failed.',
      });
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <p>Loading course details...</p>;

  if (!course) {
    return (
      <div className="card empty-state">
        <FontAwesomeIcon icon={faCircleExclamation} size="2x" />
        <p>{message.text || 'Course not found.'}</p>
        <Link to="/courses" className="btn btn-primary">
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/courses" className="back-link">
        <FontAwesomeIcon icon={faArrowLeft} />
        <span>Back to Courses</span>
      </Link>

      {message.text && (
        <div className={`alert alert-${message.type}`}>
          <FontAwesomeIcon
            icon={message.type === 'success' ? faCircleCheck : faCircleExclamation}
          />
          <span>{message.text}</span>
        </div>
      )}

      <div className="card details-card">
        <div className="details-header">
          <div>
            <span className="category-badge">{course.category}</span>
            <h1>{course.title}</h1>
          </div>
          <div className="details-fee-box">
            <small>Course Fee</small>
            <strong>₹{course.fee.toLocaleString('en-IN')}</strong>
          </div>
        </div>

        <div className="details-info-grid">
          <div className="details-info-item">
            <FontAwesomeIcon icon={faChalkboardUser} className="details-info-icon" />
            <div>
              <small style={{ color: 'var(--text-muted)', display: 'block' }}>Trainer</small>
              <strong>{course.trainer}</strong>
            </div>
          </div>

          <div className="details-info-item">
            <FontAwesomeIcon icon={faClock} className="details-info-icon" />
            <div>
              <small style={{ color: 'var(--text-muted)', display: 'block' }}>Duration</small>
              <strong>{course.duration}</strong>
            </div>
          </div>

          <div className="details-info-item">
            <FontAwesomeIcon icon={faTag} className="details-info-icon" />
            <div>
              <small style={{ color: 'var(--text-muted)', display: 'block' }}>Category</small>
              <strong>{course.category}</strong>
            </div>
          </div>
        </div>

        <h3 style={{ marginBottom: '0.5rem' }}>About this Course</h3>
        <p className="details-description">{course.description}</p>

        {isAdmin ? (
          <Link to="/admin/courses" className="btn btn-secondary">
            Manage in Admin Panel
          </Link>
        ) : alreadyEnrolled ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <span className="status-badge">
              <FontAwesomeIcon icon={faCircleCheck} />
              Already Enrolled
            </span>
            <Link to="/my-enrollments" className="btn btn-secondary">
              <FontAwesomeIcon icon={faBookmark} />
              <span>Go to My Enrollments</span>
            </Link>
          </div>
        ) : (
          <button className="btn btn-primary" onClick={handleEnroll} disabled={enrolling}>
            <FontAwesomeIcon icon={faBookmark} />
            <span>
              {!isAuthenticated
                ? 'Login to Enroll'
                : enrolling
                ? 'Enrolling...'
                : 'Enroll Now'}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}