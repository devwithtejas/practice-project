import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <span>Build skills for today&apos;s tech world</span>
        <h1>Learn in-demand development courses.</h1>
        <p>Grow your career with instructor-led classes, real-world projects, and a supportive community.</p>
        <Link to="/courses" className="button">Explore Courses</Link>
      </div>
      <div className="hero-image" />
    </section>
  );
}

export default Home;
