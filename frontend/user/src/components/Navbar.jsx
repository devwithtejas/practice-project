import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="user-navbar">
      <div className="logo">Learning Hub</div>
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/login">Login</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
