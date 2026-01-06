import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./KidneyPage.css";

import bgImage from "../../images/bg_image1.jpg";
import heart1 from "../../images/heart1.jpg";
import heart2 from "../../images/heart2.jpg";
import heart3 from "../../images/heart3.jpg";

const HeartPage = () => {
  const navigate = useNavigate();

  return (
    <div className="kidney-page">
      {/* ================= HERO SECTION ================= */}
     <header
  className="hero-section d-flex align-items-center justify-content-center text-center"
  style={{
    backgroundImage: `url(${bgImage})`,
    height: "60vh",
  }}
>
  <div className="overlay"></div>
  <div className="hero-content animate__animated animate__fadeInDown">
    <h1 className="text-white fw-bold display-4">
      Heart Organ Transplantation
    </h1>
    <p className="text-light lead">
      Advanced life-saving treatment for end-stage heart failure
    </p>
    <Button
      variant="primary"
      size="lg"
      className="mt-3"
      onClick={() =>
        (window.location.href = "http://localhost:3000/donor/register")
      }
    >
      Register as Donor
    </Button>
  </div>
</header>

      {/* ================= ABOUT SECTION ================= */}
      <Container className="section">
        <Row className="align-items-center g-5">
          <Col md={7}>
            <h2 className="section-title">
              About the Heart & Heart Diseases
            </h2>
            <p className="section-text">
              The heart is a vital organ responsible for pumping oxygen-rich
              blood throughout the body. Severe conditions such as
              cardiomyopathy, coronary artery disease, and heart failure
              weaken this function. When irreversible, heart transplantation
              becomes a life-saving option.
            </p>
            <ul className="custom-list">
              <li>End-stage heart failure</li>
              <li>Cardiomyopathy</li>
              <li>Coronary artery disease</li>
              <li>Congenital heart defects</li>
              <li>Severe valvular disease</li>
            </ul>
          </Col>
          <Col md={5}>
            <img
              src={heart1}
              alt="Healthy heart"
              className="img-fluid rounded-4 shadow-lg"
            />
          </Col>
        </Row>
      </Container>

      {/* ================= PRE-TRANSPLANT ================= */}
      <section className="section-alt">
        <Container>
          <h2 className="section-title text-center mb-5">
            Pre-Transplant Evaluation
          </h2>

          <Row className="g-4">
            {[
              {
                title: "Medical Assessment",
                items: [
                  "Heart imaging & function tests",
                  "Blood and organ function tests",
                  "Infection screening",
                  "Fitness for surgery",
                ],
              },
              {
                title: "Donor Compatibility",
                items: [
                  "Blood group matching",
                  "Body size compatibility",
                  "Immune cross-matching",
                  "Reduced rejection risk",
                ],
              },
              {
                title: "Psychological Review",
                items: [
                  "Mental readiness",
                  "Medication awareness",
                  "Emotional stability",
                  "Family support evaluation",
                ],
              },
            ].map((card, index) => (
              <Col md={4} key={index}>
                <Card className="care-card h-100">
                  <Card.Body>
                    <h5 className="care-title">{card.title}</h5>
                    <ul>
                      {card.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ================= SURGERY ================= */}
      <Container className="section">
        <Row className="align-items-center g-5">
          <Col md={6}>
            <img
              src={heart2}
              alt="Heart transplant surgery"
              className="img-fluid rounded-4 shadow-lg"
            />
          </Col>
          <Col md={6}>
            <h2 className="section-title">
              Heart Transplant Surgery
            </h2>
            <p className="section-text">
              Heart transplant surgery involves replacing a failing heart
              with a healthy donor heart under general anesthesia.
            </p>
            <ul className="custom-list">
              <li>Duration: 4–6 hours</li>
              <li>ICU monitoring required</li>
              <li>Hospital stay: 2–3 weeks</li>
            </ul>
          </Col>
        </Row>
      </Container>

     {/* Post-Transplant Care */}
<Container className="my-5">
  <h2 className="fw-bold text-primary mb-3">Post-Transplant Care</h2>
  <p className="lead">
    Lifelong care is essential after heart transplantation to ensure
    long-term success. Patients must follow strict medical guidance,
    including medications, regular monitoring, and lifestyle changes.
  </p>

  <Row>
    <Col md={6}>
      <ul>
        <li>Immunosuppressive medications to prevent organ rejection</li>
        <li>Regular heart biopsies, scans, and blood tests</li>
        <li>Infection prevention and early detection</li>
        <li>Blood pressure and cholesterol control</li>
      </ul>
    </Col>

    <Col md={6}>
      <ul>
        <li>Heart-healthy diet</li>
        <li>Cardiac rehabilitation and supervised exercise</li>
        <li>No smoking or alcohol consumption</li>
        <li>Strict, lifelong medication adherence</li>
      </ul>
    </Col>
  </Row>
</Container>

      {/* ================= STATISTICS ================= */}
      <Container className="section">
        <Row className="align-items-center g-5">
          <Col md={6}>
            <h2 className="section-title">
              Statistical Insights
            </h2>
            <p className="section-text">
              Advances in surgical techniques and immunosuppressive therapy
              have significantly improved transplant outcomes.
            </p>
            <ul className="custom-list">
              <li>6,000+ heart transplants annually</li>
              <li>1-year survival rate: ~90%</li>
              <li>5-year survival rate: ~75%</li>
              <li>Improved quality of life</li>
            </ul>
          </Col>
          <Col md={6}>
            <img
              src={heart3}
              alt="Heart transplant statistics"
              className="img-fluid rounded-4 shadow-lg"
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default HeartPage;
