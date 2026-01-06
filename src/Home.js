import "./Home.css";
import image1 from "./images/image1.jpg";
import image2 from "./images/image2.jpg";
import image3 from "./images/image3.jpg";
import image4 from "./images/image4.jpg";

import image5 from "./images/image5.jpg";
import image6 from "./images/image6.jpg";
import { Link } from "react-router-dom";
function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero-section text-white text-center">
        <div className="container">
          <h1 className="hero-title">
            Connecting Lives Through Organ Donation
          </h1>
          <p className="hero-subtitle">
            Secure, ethical, and intelligent organ matching system
          </p>

          <div className="donor-card mt-4">
            <h2>🩸 Registered Donors</h2>
            <h1 className="donor-count">12,458+</h1>
          </div>

          <div className="mt-4">
            <Link to="/register" className="btn btn-warning btn-lg me-3">
              Register Now
            </Link>
            <Link to="/login" className="btn btn-outline-light btn-lg">
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* INFO SECTION */}
      <section className="info-section container mt-5">
        <div className="row text-center">

          <div className="col-md-4 mb-4">
            <div className="info-card">
              <div className="icon-circle large-icon">
                <img src={image1} alt="Purpose" />
              </div>
              <h5>🩺 Purpose of the System</h5>
              <p>
                This platform connects organ donors and recipients.
                It supports hospitals in managing organ allocation.
                The goal is to save lives through technology.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="info-card">
              <div className="icon-circle large-icon">
                <img src={image2} alt="Matching" />
              </div>
              <h5>🔗 How Matching Works</h5>
              <p>
                The system checks blood group and organ type.
                Urgency and location are evaluated.
                The best possible match is generated.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="info-card">
              <div className="icon-circle large-icon">
                <img src={image3} alt="Users" />
              </div>
              <h5>👥 Who Can Use This Platform</h5>
              <p>
                Donors can register organ details.
                Recipients can request organs.
                Hospitals verify and manage matches.
              </p>
            </div>
          </div>

        </div>
      </section>
{/* IMPACT SECTION */}
<section className="impact-section container mt-5">
  <div className="row align-items-center justify-content-between">

    {/* LEFT CONTENT */}
    <div className="col-md-6 impact-text">
      <h2 className="impact-title">
        ❤️ One donor can save up to 8 lives.
      </h2>

      <p className="impact-description">
        Your decision can be someone’s second chance at life.
        Organ donation builds hope for families in need.
        Each donor strengthens the healthcare system.
        Together, we can save lives through compassion.
      </p>
    </div>

    {/* RIGHT IMAGE */}
    <div className="col-md-5 d-flex justify-content-center">
      <div className="impact-image-wrapper">
        <img
          src={image4}
          alt="Life Saving Impact"
          className="impact-image"
        />
      </div>
    </div>

  </div>
</section>
<section className="container mt-5">

  {/* DONOR SECTION */}
  <div className="row align-items-center mb-5 donor-recipient-card">
    
    {/* LEFT CONTENT */}
    <div className="col-md-6 text-center">
      <h3 className="section-title">🩸 For Donors</h3>

      <p>Becoming an organ donor is a powerful act of compassion and humanity.</p>
      <p>Your decision can save multiple lives and give families a second chance.</p>
      <p>Registered donors help hospitals respond faster in critical situations.</p>
      <p>Join today and become a reason someone gets to live tomorrow.</p>

      <Link to="/donor/register" className="btn btn-success mt-3 px-4">
        Register as Donor
      </Link>
    </div>

    {/* RIGHT IMAGE */}
    <div className="col-md-6 text-center">
      <img src={image6} alt="Donor" className="side-image" />
    </div>

  </div>

  {/* RECIPIENT SECTION */}
  <div className="row align-items-center donor-recipient-card">
    
    {/* LEFT CONTENT */}
    <div className="col-md-6 text-center">
      <h3 className="section-title">🧑‍⚕️ For Recipients</h3>

      <p>Finding the right organ match can be life-changing and time-critical.</p>
      <p>Our system ensures fair and accurate matching based on medical needs.</p>
      <p>Recipients receive verified, secure, and ethical organ allocation support.</p>
      <p>Register to connect with hospitals and access life-saving opportunities.</p>

      <Link to="/recipient/register" className="btn btn-primary mt-3 px-4">
        Register as Recipient
      </Link>
    </div>

    {/* RIGHT IMAGE */}
    <div className="col-md-6 text-center">
      <img src={image5} alt="Recipient" className="side-image" />
    </div>

  </div>

</section>
     
         
      

      
    </>
  );
}

export default Home;
