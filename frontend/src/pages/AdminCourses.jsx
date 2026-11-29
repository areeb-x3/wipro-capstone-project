import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPlus,
  faPenToSquare,
  faTrash,
  faFloppyDisk,
  faXmark,
  faCircleCheck,
  faCircleExclamation,
  faBookOpen,
} from '@fortawesome/free-solid-svg-icons';
import { courseApi } from '../api/apiService';
import './AdminCourses.css';

const emptyForm = {
  title: '',
  category: '',
  trainer: '',
  duration: '',
  fee: '',
  description: '',
};

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const loadCourses = async () => {
    try {
      const data = await courseApi.getAll();
      setCourses(data);
    } catch (err) {
      setMessage({ type: 'danger', text: 'Failed to load courses.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Course title is required.';
    if (!form.category.trim()) newErrors.category = 'Category is required.';
    if (!form.trainer.trim()) newErrors.trainer = 'Trainer name is required.';
    if (!form.duration.trim()) newErrors.duration = 'Duration is required (e.g. 6 Weeks).';
    if (!form.fee || isNaN(form.fee) || Number(form.fee) <= 0) {
      newErrors.fee = 'Enter a valid course fee greater than 0.';
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      newErrors.description = 'Description must be at least 15 characters.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    if (!validate()) return;

    setSubmitting(true);
    try {
      if (editingId) {
        await courseApi.update(editingId, form);
        setMessage({ type: 'success', text: 'Course updated successfully.' });
      } else {
        await courseApi.create(form);
        setMessage({ type: 'success', text: 'New course added successfully.' });
      }
      setForm(emptyForm);
      setEditingId(null);
      setErrors({});
      await loadCourses();
    } catch (err) {
      setMessage({
        type: 'danger',
        text: err.response?.data?.message || err.message || 'Operation failed.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (course) => {
    setEditingId(course.id);
    setForm({
      title: course.title,
      category: course.category,
      trainer: course.trainer,
      duration: course.duration,
      fee: String(course.fee),
      description: course.description,
    });
    setErrors({});
    setMessage({ type: '', text: '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
    setErrors({});
  };

  const handleDelete = async (id, title) => {
    const confirmed = window.confirm(`Are you sure you want to delete "${title}"?`);
    if (!confirmed) return;

    setMessage({ type: '', text: '' });
    try {
      await courseApi.remove(id);
      setMessage({ type: 'success', text: `Deleted "${title}".` });
      if (editingId === id) handleCancelEdit();
      await loadCourses();
    } catch (err) {
      setMessage({
        type: 'danger',
        text: err.response?.data?.message || 'Failed to delete course.',
      });
    }
  };

  return (
    <div className="admin-layout">
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1>Admin Course Management</h1>
          <p>Add, update, or remove training courses from the catalogue</p>
        </div>
      </div>

      {message.text && (
        <div className={`alert alert-${message.type}`}>
          <FontAwesomeIcon
            icon={message.type === 'success' ? faCircleCheck : faCircleExclamation}
          />
          <span>{message.text}</span>
        </div>
      )}

      {/* Add / Edit Course Form */}
      <div className="card">
        <h2 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>
          {editingId ? 'Edit Course' : 'Add New Course'}
        </h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className="admin-form-grid">
            <div className="form-group">
              <label htmlFor="title">Course Title</label>
              <input
                id="title"
                type="text"
                className="form-control"
                placeholder="e.g. Spring Boot Microservices"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
              {errors.title && <span className="field-error">{errors.title}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="category">Category</label>
              <input
                id="category"
                type="text"
                className="form-control"
                placeholder="e.g. Backend, Frontend, Database"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              />
              {errors.category && <span className="field-error">{errors.category}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="trainer">Trainer Name</label>
              <input
                id="trainer"
                type="text"
                className="form-control"
                placeholder="e.g. Rajesh Sharma"
                value={form.trainer}
                onChange={(e) => setForm({ ...form, trainer: e.target.value })}
              />
              {errors.trainer && <span className="field-error">{errors.trainer}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="duration">Duration</label>
              <input
                id="duration"
                type="text"
                className="form-control"
                placeholder="e.g. 6 Weeks"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
              />
              {errors.duration && <span className="field-error">{errors.duration}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="fee">Fee (₹)</label>
              <input
                id="fee"
                type="number"
                className="form-control"
                placeholder="e.g. 3999"
                value={form.fee}
                onChange={(e) => setForm({ ...form, fee: e.target.value })}
              />
              {errors.fee && <span className="field-error">{errors.fee}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              rows="3"
              className="form-control"
              placeholder="Write a clear summary of what students will learn..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            {errors.description && <span className="field-error">{errors.description}</span>}
          </div>

          <div className="admin-form-actions">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <FontAwesomeIcon icon={editingId ? faFloppyDisk : faPlus} />
              <span>
                {submitting
                  ? 'Saving...'
                  : editingId
                  ? 'Update Course'
                  : 'Add Course'}
              </span>
            </button>

            {editingId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCancelEdit}
              >
                <FontAwesomeIcon icon={faXmark} />
                <span>Cancel</span>
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Existing Courses Table */}
      <div className="card">
        <h2 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>
          All Courses ({courses.length})
        </h2>

        {loading ? (
          <p>Loading courses...</p>
        ) : courses.length === 0 ? (
          <div className="empty-state">
            <FontAwesomeIcon icon={faBookOpen} size="2x" />
            <p>No courses added yet.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Trainer</th>
                  <th>Duration</th>
                  <th>Fee</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course.id}>
                    <td>
                      <strong>{course.title}</strong>
                    </td>
                    <td>
                      <span className="category-badge" style={{ marginBottom: 0 }}>
                        {course.category}
                      </span>
                    </td>
                    <td>{course.trainer}</td>
                    <td>{course.duration}</td>
                    <td>₹{Number(course.fee).toLocaleString('en-IN')}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => handleEdit(course)}
                        >
                          <FontAwesomeIcon icon={faPenToSquare} />
                          <span>Edit</span>
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(course.id, course.title)}
                        >
                          <FontAwesomeIcon icon={faTrash} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}