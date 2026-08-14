import { useState } from 'react';
import Courses from '../../../user/src/pages/Courses';

const initialState = {
  title: '',
  instructor: '',
  duration: '',
  price: '',
  description: '',
  image: ''
};

function CardForm({ onAdd }) {
  const [course, setCourse] = useState(initialState);

  const handleChange = (event) => {
    setCourse({ ...course, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onAdd(course);
    setCourse(initialState);
  } ;
  

  return (
    <form className="course-form" onSubmit={handleSubmit}>
      <label>
        Title
        <input name="title" value={course.title} onChange={handleChange} required />
      </label>
      <label>
        Instructor
        <input name="instructor" value={course.instructor} onChange={handleChange} required />
      </label>
      <label>
        Duration
        <input name="duration" value={course.duration} onChange={handleChange} required />
      </label>
      <label>
        Price
        <input name="price" value={course.price} onChange={handleChange} required />
      </label>
      <label>
        Description
        <textarea name="description" value={course.description} onChange={handleChange} required />
      </label>
      <label>
        Image URL
        <input name="image" value={course.image} onChange={handleChange} />
      </label>
      <button type="submit">Create Course</button>
    </form>
  );
}

export default Courses;
