
import { NavLink } from 'react-router-dom';
import React from 'react';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-primary navbar-dark px-5 rounded">
      <div className="container-fluid">
        <NavLink className="navbar-brand px-5 fs-4" to="/"> React Web-Store </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ">
            

            <li className="nav-item d-flex">
              <NavLink className="nav-link fs-5" aria-current="page" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fs-5" to="/products">
                Products
              </NavLink>
            </li>
                <li className="nav-item">
                  <NavLink className="nav-link fs-5" to="/about">
                    About
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link fs-5" to="/contact">
                    Contact
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </nav>
  );
}

export default Navbar;
