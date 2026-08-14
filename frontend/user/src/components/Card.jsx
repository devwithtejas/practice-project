function Card({ course }) {
  return (
    <article className="user-course-card">
      <img src={course.image} alt={course.title} />
      <div className="content">
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        <div className="meta">
          <span>{course.instructor}</span>
          <span>{course.duration}</span>
          <span>{course.price}</span>
        </div>
      </div>
    </article>
  );
}

export default Card;
