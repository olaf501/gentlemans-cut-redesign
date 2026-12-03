import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark border-bottom border-secondary py-3">
      <div className="container d-flex flex-column flex-lg-row gap-3">

        <NavLink
          to="/"
          className="navbar-brand text-warning fw-bold m-0"
        >
          THE GENTLEMAN'S CUT
        </NavLink>

        <div className="d-flex flex-wrap justify-content-center gap-3">

          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>

          <NavLink to="/services" className="nav-link">
            Services
          </NavLink>

          <NavLink to="/about" className="nav-link">
            About
          </NavLink>

          <NavLink to="/contact" className="nav-link">
            Contact
          </NavLink>

        </div>
      </div>
    </nav>
  )
}

export default Navbar