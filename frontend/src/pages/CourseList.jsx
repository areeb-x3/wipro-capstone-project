import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMagnifyingGlass,
  faClock,
  faChalkboardUser,
  faArrowRight,
  faCircleExclamation,
  faBookOpen,
} from '@fortawesome/free-solid-svg-icons';
import { courseApi } from '../api/apiService';
import './Courses.css';

export default function CourseList() {
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await courseApi.getAll();
        setCourses(data);
      } catch (err) {
        setError('Failed to load courses. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const categories = ['ALL', ...new Set(courses.map((c) => c.category))];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.trainer.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'ALL' || course.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Available Training Courses</h1>
          <p>Explore courses and enroll to start learning</p>
        </div>
      </div>

      <div className="search-bar">
        <div className="search-input-wrap">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search by course name, category, or trainer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="form-control category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'ALL' ? 'All Categories' : cat}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="alert alert-danger">
          <FontAwesomeIcon icon={faCircleExclamation} />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <p>Loading courses...</p>
      ) : filteredCourses.length === 0 ? (
        <div className="card empty-state">
          <FontAwesomeIcon icon={faBookOpen} size="2x" />
          <p>No courses match your search.</p>
        </div>
      ) : (
        <div className="course-grid">
          {filteredCourses.map((course) => (
            <div key={course.id} className="card course-card">
              <div>
                <span className="category-badge">{course.category}</span>
                <h2>{course.title}</h2>
                <p className="course-desc">{course.description}</p>
              </div>

              <div>
                <div className="course-meta">
                  <span>
                    <FontAwesomeIcon icon={faChalkboardUser} />
                    {course.trainer}
                  </span>
                  <span>
                    <FontAwesomeIcon icon={faClock} />
                    {course.duration}
                  </span>
                </div>

                <div className="course-card-footer" style={{ marginTop: '0.85rem' }}>
                  <span className="course-fee">₹{course.fee.toLocaleString('en-IN')}</span>
                  <Link to={`/courses/${course.id}`} className="btn btn-primary">
                    <span>View Details</span>
                    <FontAwesomeIcon icon={faArrowRight} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}