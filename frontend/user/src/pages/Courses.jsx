import { useEffect, useState } from 'react';
import Card from '../components/Card';

const API_URL = 'http://localhost:5000/api/courses';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Unable to fetch courses');
      }
      const data = await response.json();
      setCourses(data);
      setLoading(false);
    } catch (e) {
      setError('Unable to load courses.');
      setLoading(false);
    }
  };

  return (
    <section className="page-section">
      <div className="course-header">
        <h2>Available Courses</h2>
        <p>Browse our latest courses and choose the best path for your career.</p>
      </div>

      {loading ? (
        <p>Loading courses...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        <div className="courses-grid">
          {courses.map((course) => (
            <Card key={course.id} course={course} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Courses;
