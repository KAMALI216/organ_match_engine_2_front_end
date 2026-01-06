import React from "react";
import { Link } from "react-router-dom";
import "../Footer.css";

function Footer() {
  return (
    <footer className="footer-section mt-5">
      <div className="container">
        <div className="row">

          <div className="col-md-4 mb-3">
            <h5>Policies</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/terms" className="text-decoration-none text-light">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-decoration-none text-light">
                  Privacy Policy
                </Link>
              </li>
              
              <li>
                <Link to="/ethical-guidelines" className="text-decoration-none text-light">
                  Ethical Guidelines
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-md-4 mb-3">
            <h5>Contact</h5>
            <p>Email: support@organdonation.org</p>
            <p>Phone: +91 98765 43210</p>
            <p>City Hospital, India</p>
          </div>

          <div className="col-md-4 mb-3">
            <h5>Feedback</h5>
            <p>Report an issue</p>
            <p>Send Feedback</p>
          </div>

        </div>

        <hr />
        <p className="text-center mt-3">
          © 2025 Organ Donation Match Engine
        </p>
      </div>
    </footer>
  );
}

export default Footer;
