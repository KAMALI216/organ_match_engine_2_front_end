import React from "react";
import "./About.css";
import heroImage from "../images/image9.png";
import missionImage from "../images/image9.jpg";
import visionImage from "../images/image10.png";
import systemImage from "../images/image11.jpg";

const About = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="about-overlay"></div>
        <div className="about-content">
          <h1>One Donor Can Help Transform Upto 8 Lives</h1>
          <p>
            By pledging your organs today, you give hope, time, and a second
            chance to patients waiting for transplants.
          </p>
          <button className="pledge-btn">Pledge Now</button>
        </div>
      </section>

      {/* Mission Section - Content Left, Image Right */}
      <div className="about-sections">
        <section className="about-section mission">
          <div className="section-content">
           
            <h2 className="section-title">Our Mission</h2>
            <div className="section-text">
              <p>To increase organ donor pledges in India through large-scale awareness using media, institutions, and community training.</p>
              <p>To educate and support organ failure patients with information, counselling, and possible financial assistance.</p>
              <p>To influence public policy on organ donation through advocacy and collaboration with NGOs.</p>
            </div>
          </div>
          <div 
            className="section-image"
            style={{ backgroundImage: `url(${missionImage})` }}
          />
        </section>

        {/* Vision Section - Image Left, Content Right */}
        <section className="about-section reverse vision">
          <div className="section-content">
            
            <h2 className="section-title">Our Vision</h2>
            <div className="section-text">
              <p>To build a nationwide, inclusive organ donation awareness system accessible to all sections of society.</p>
              <p>To ensure no patient suffers due to lack of information, access, or organized transplant networks.</p>
              <p>To create a future where organ donation is widely accepted, efficient, and life-saving across India.</p>
            </div>
          </div>
          <div 
            className="section-image"
            style={{ backgroundImage: `url(${visionImage})` }}
          />
        </section>

        {/* System Section - Content Left, Image Right */}
        <section className="about-section system">
          <div className="section-content">
            
            <h2 className="section-title">Our System</h2>
            <div className="section-text">
              <p>Streamlined digital platform connecting donors, hospitals, and patients with real-time matching.</p>
              <p>Certified training programs for medical staff and community leaders across 500+ districts.</p>
              <p>Blockchain-secured donor registry ensuring transparency, privacy, and instant verification nationwide.</p>
            </div>
          </div>
          <div 
            className="section-image"
            style={{ backgroundImage: `url(${systemImage})` }}
          />
        </section>
      </div>
    </>
  );
};

export default About;
