 import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const closeSidebar = () => {
    const closeBtn = document.querySelector("#mobileSidebar .btn-close");
    if (closeBtn) {
      closeBtn.click();
    }
  };
  return (
    <nav
      className="navbar navbar-expand-lg border-bottom navbar-light bg-white"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 1000,
      }}
    >
      <div className="container-fluid">
        {/* Zerodha Logo */}
        <Link className="navbar-brand ms-lg-5" to="/">
          <img src="media/logo.svg" alt="logo" style={{ width: "130px" }} />
        </Link>

        {/* Hamburger Button (Sirf Phone par dikhega) */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#mobileSidebar"
          aria-controls="mobileSidebar"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Left Side Drawer (Sirf Phone par) + Purana Navbar (Window par) */}
        <div
          className="offcanvas-lg offcanvas-start w-lg-auto"
          tabIndex="-1"
          id="mobileSidebar"
          style={{ width: "260px" }}
        >
          {/* Drawer Header (Sirf Phone par) */}
          <div className="offcanvas-header border-bottom d-lg-none">
            <img src="media/logo.svg" alt="logo" style={{ width: "120px" }} />
            <button
              type="button"
              className="btn-close shadow-none"
              data-bs-dismiss="offcanvas"
              data-bs-target="#mobileSidebar"
              aria-label="Close"
            ></button>
          </div>

          {/* Menu Links */}
          <div className="offcanvas-body justify-content-lg-end">
            <ul className="navbar-nav gap-lg-4 me-lg-5 text-start">
              <li className="nav-item   py-1 py-lg-0">
                <Link className="nav-link active" aria-current="page" to="/signup" onClick={closeSidebar}>
                  <i className="fas fa-user-plus me-3 d-lg-none text-primary"></i>
                  Signup
                </Link>
              </li>
              <li className="nav-item   py-1 py-lg-0">
                <Link className="nav-link" to="/about" onClick={closeSidebar}>
                  <i className="fas fa-info-circle me-3 d-lg-none text-primary"></i>
                  About
                </Link>
              </li>
              <li className="nav-item   py-1 py-lg-0">
                <Link className="nav-link" to="/products" onClick={closeSidebar}>
                  <i className="fas fa-box-open me-3 d-lg-none text-primary"></i>
                  Products
                </Link>
              </li>
              <li className="nav-item   py-1 py-lg-0">
                <Link className="nav-link" to="/pricing" onClick={closeSidebar}>
                  <i className="fas fa-tag me-3 d-lg-none text-primary"></i>
                  Pricing
                </Link>
              </li>
              <li className="nav-item py-1 py-lg-0">
                <Link className="nav-link" to="/support" onClick={closeSidebar}>
                  <i className="fas fa-headset me-3 d-lg-none text-primary"></i>
                  Support
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}