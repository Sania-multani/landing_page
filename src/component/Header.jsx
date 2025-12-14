import React from "react";



const Header = () => {
  return (
    <header className="energy-header">
      <nav className="navbar navbar-expand-lg navbar-dark container">
        
        {/* LOGO */}
        <a className="navbar-brand fw-bold energy-logo" href="#">
          ENERGY DRINK
        </a>

        {/* TOGGLER (MOBILE) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#energyNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAV LINKS */}
        <div className="collapse navbar-collapse" id="energyNavbar">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4">
            <li className="nav-item">
              <a className="nav-link active" href="#">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Product
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                About
              </a>
            </li>

            {/* LOGIN BUTTON */}
            <li className="nav-item">
              <button className="btn energy-login-btn">
                Login
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
