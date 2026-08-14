import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import courses from './components/courses';
import './index.css';

const API_URL = 'http://localhost:5000/api/courses';

function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setCourses(data);
      setLoading(false);
    } catch (error) {
      setError('Unable to load courses from backend.');
      setLoading(false);
    }
  };

  const handleAdd = async (course) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(course)
      });
      if (!response.ok) {
        throw new Error('Failed to add course');
      }
      const newCourse = await response.json();
      setCourses((prev) => [...prev, newCourse]);
    } catch (error) {
      setError('Failed to add course.');
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        throw new Error('Failed to delete course');
      }
      setCourses((prev) => prev.filter((course) => course.id !== id));
    } catch (error) {
      setError('Failed to delete course.');
    }
  };

  return (
    <div className="admin-app">
      <Navbar />
      <main className="container">
        <section className="hero">
          <div>
            <h1>Admin Course Dashboard</h1>
            <p>Manage course listings and publish learning content.</p>
          </div>
        </section>

        <section className="grid">
          <div className="card-panel">
            <h2>Add New Course</h2>
            <CardForm onAdd={handleAdd} />
          </div>

          <div className="card-panel">
            <h2>Current Courses</h2>
            {loading ? (
              <p>Loading...</p>
            ) : error ? (
              <p className="error">{error}</p>
            ) : (
              <div className="course-list">
                {courses.map((course) => (
                  <article key={course.id} className="course-card">
                    <img src={course.image} alt={course.title} />
                    <div className="course-content">
                      <h3>{course.title}</h3>
                      <p>{course.description}</p>
                      <p>
                        <strong>Instructor:</strong> {course.instructor}
                      </p>
                      <p>
                        <strong>Duration:</strong> {course.duration}
                      </p>
                      <p>
                        <strong>Price:</strong> {course.price}
                      </p>
                      <button onClick={() => handleDelete(course.id)}>Delete</button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
