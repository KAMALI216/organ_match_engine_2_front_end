import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./KidneyPage.css";

import bgImage from "../../images/bg_image1.jpg";
import kidney1 from "../../images/kidney1.jpg";
import kidney2 from "../../images/kidney2.jpg";
import kidney3 from "../../images/kidney3.png";

const KidneyPage = () => {
  const navigate = useNavigate();

  return (
    <div className="kidney-page">
      {/* Hero Section */}
      <header
        className="hero-section d-flex align-items-center justify-content-center text-center"
        style={{
          backgroundImage: `url(${bgImage})`,
          height: "60vh", // reduced height for bg image
        }}
      >
        <div className="overlay"></div>
        <div className="hero-content animate__animated animate__fadeInDown">
          <h1 className="text-white fw-bold display-4">
            Kidney Organ Transplantation
          </h1>
          <p className="text-light lead">
            Life-saving treatment for End-Stage Renal Disease
          </p>
          <Button
            variant="primary"
            size="lg"
            className="mt-3"
            onClick={() => (window.location.href = "http://localhost:3000/donor/register")}
          >
            Register as Donor
          </Button>
        </div>
      </header>

      {/* About Kidney & Disease */}
      <Container className="my-5">
        <Row>
          <Col>
            <h2 className="fw-bold text-primary mb-3">
              About Kidney & Kidney Diseases
            </h2>
            <p className="lead">
              Kidneys filter waste, balance body fluids, regulate blood pressure, 
              and produce vital hormones. <br />
              When damaged, they cause severe health complications and chronic illnesses. <br />
              Early detection and treatment are crucial for long-term health.
            </p>
            <ul>
              <li>Chronic Kidney Disease (CKD)</li>
              <li>End-Stage Renal Disease (ESRD)</li>
              <li>Diabetic Nephropathy</li>
              <li>Hypertension-related Kidney Damage</li>
              <li>Polycystic Kidney Disease</li>
            </ul>
          </Col>
        </Row>
      </Container>

     {/* Pre-Transplant Evaluation */}
<section className="section section-alt my-5">
  <Container>
    <div className="text-center mb-5">
      <h2 className="fw-bold text-primary">Pre-Transplant Evaluation</h2>
      <p className="text-muted lead">
        Comprehensive assessment ensures donor-recipient safety and transplant success.
      </p>
    </div>

    <Row className="g-4">
      <Col md={4}>
        <Card className="care-card h-100">
          <Card.Body>
            <h5 className="care-title">Medical Assessment</h5>
            <ul className="care-list">
              <li>Comprehensive blood and kidney function tests</li>
              <li>Screening for infections and heart health</li>
              <li>Cancer evaluation for transplant safety</li>
              <li>Baseline health assessment before surgery</li>
            </ul>
          </Card.Body>
        </Card>
      </Col>

      <Col md={4}>
        <Card className="care-card h-100">
          <Card.Body>
            <h5 className="care-title">Donor Compatibility</h5>
            <ul className="care-list">
              <li>Blood group matching</li>
              <li>Tissue typing (HLA) compatibility</li>
              <li>Cross-match testing to avoid rejection</li>
              <li>Ensures donor-recipient safety</li>
            </ul>
          </Card.Body>
        </Card>
      </Col>

      <Col md={4}>
        <Card className="care-card h-100">
          <Card.Body>
            <h5 className="care-title">Psychological Evaluation</h5>
            <ul className="care-list">
              <li>Mental readiness for surgery</li>
              <li>Commitment to lifelong medication</li>
              <li>Emotional and stress management</li>
              <li>Family and social support assessment</li>
            </ul>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  </Container>
</section>


      {/* Kidney Transplant Surgery */}
      <Container className="my-5 bg-light p-4 rounded">
        <Row className="align-items-center">
          <Col md={6}>
            <h2 className="fw-bold text-primary mb-3">
              Kidney Transplant Surgery
            </h2>
            <p>
              A healthy donor kidney is placed in the lower abdomen. <br />
              It is connected to blood vessels and the bladder. <br />
              Original kidneys usually remain intact.
            </p>
            <ul>
              <li>Surgery duration: 3–4 hours</li>
              <li>Performed under general anesthesia</li>
              <li>Hospital stay: 5–10 days</li>
            </ul>
          </Col>
          <Col md={6} className="text-center">
            <img
              src={kidney1}
              alt="Kidney Transplant Surgery"
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>
      </Container>

      {/* Post-Transplant Care */}
      <Container className="my-5">
        <h2 className="fw-bold text-primary mb-3">Post-Transplant Care</h2>
        <p className="lead">
          Post-transplant care ensures long-term success. <br />
          Patients must follow strict medical guidance. <br />
          Lifestyle changes are essential for recovery.
        </p>
        <Row>
          <Col md={6}>
            <ul>
              <li>Immunosuppressive medications to prevent rejection</li>
              <li>Regular blood and kidney function tests</li>
              <li>Infection prevention and monitoring</li>
              <li>Blood pressure and sugar control</li>
            </ul>
          </Col>
          <Col md={6}>
            <ul>
              <li>Healthy diet with reduced salt intake</li>
              <li>Avoid smoking and alcohol</li>
              <li>Regular physical activity</li>
              <li>Strict medication adherence</li>
            </ul>
          </Col>
        </Row>
      </Container>

      {/* Data Analysis & Statistics */}
      <Container className="my-5">
        <Row className="align-items-center">
          <Col md={6}>
            <h2 className="fw-bold text-primary mb-3">Statistical Analysis</h2>
            <p className="lead">
              Kidney transplantation is the most common organ transplant worldwide. <br />
              It offers the best long-term outcomes for ESRD patients. <br />
              Survival rates remain high with proper care.
            </p>
            <ul>
              <li>~65% of all organ transplants are kidney transplants</li>
              <li>112,000+ kidney transplants performed globally (2023)</li>
              <li>1-year survival rate: 95%</li>
              <li>5-year survival rate: 85%</li>
            </ul>
          </Col>
          <Col md={6} className="text-center">
            <img
              src={kidney3}
              alt="Kidney Transplant Statistics"
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default KidneyPage;