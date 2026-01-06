import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./KidneyPage.css";

import bgImage from "../../images/bg_image1.jpg";
import lungs1 from "../../images/lungs1.jpg";
import lungs2 from "../../images/lungs2.jpg";

const LungsPage = () => {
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
            Lung Organ Transplantation
          </h1>
          <p className="text-light lead">
            Advanced life-saving treatment for end-stage lung diseases
          </p>
          <Button
            variant="primary"
            size="lg"
            className="mt-3"
            onClick={() =>
              (window.location.href =
                "http://localhost:3000/donor/register")
            }
          >
            Register as Donor
          </Button>
        </div>
      </header>

      {/* ================= ABOUT LUNGS ================= */}
      <Container className="my-5">
        <Row>
          <Col>
            <h2 className="fw-bold text-primary mb-3">
              About the Lungs & Advanced Lung Diseases
            </h2>
            <p className="lead">
              The lungs are responsible for oxygenating blood and removing carbon
              dioxide from the body. Progressive lung diseases can cause
              irreversible damage, severely impairing breathing and oxygen
              delivery to vital organs. When medical therapy fails, lung
              transplantation becomes the only definitive treatment option.
            </p>
            <ul>
              <li>Chronic Obstructive Pulmonary Disease (COPD)</li>
              <li>Idiopathic Pulmonary Fibrosis (IPF)</li>
              <li>Cystic Fibrosis</li>
              <li>Pulmonary Arterial Hypertension</li>
              <li>Severe Interstitial Lung Disease</li>
            </ul>
          </Col>
        </Row>
      </Container>

      {/* ================= PRE-TRANSPLANT EVALUATION ================= */}
      <section className="section section-alt my-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold text-primary">
              Pre-Transplant Evaluation
            </h2>
            <p className="text-muted lead">
              Rigorous assessment ensures optimal transplant outcomes and
              long-term survival.
            </p>
          </div>

          <Row className="g-4">
            <Col md={4}>
              <Card className="care-card h-100">
                <Card.Body>
                  <h5 className="care-title">Pulmonary Assessment</h5>
                  <ul className="care-list">
                    <li>Pulmonary function testing (PFTs)</li>
                    <li>High-resolution CT imaging</li>
                    <li>Arterial blood gas analysis</li>
                    <li>Exercise tolerance evaluation</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="care-card h-100">
                <Card.Body>
                  <h5 className="care-title">Donor Compatibility</h5>
                  <ul className="care-list">
                    <li>Blood type matching</li>
                    <li>Size and lung capacity compatibility</li>
                    <li>Cross-matching to prevent rejection</li>
                    <li>Minimizing immunologic risk</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="care-card h-100">
                <Card.Body>
                  <h5 className="care-title">Psychosocial Evaluation</h5>
                  <ul className="care-list">
                    <li>Psychological readiness</li>
                    <li>Ability to follow complex care plans</li>
                    <li>Substance abuse screening</li>
                    <li>Family and caregiver support</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= LUNG TRANSPLANT SURGERY ================= */}
      <Container className="my-5 bg-light p-4 rounded">
        <Row className="align-items-center">
          <Col md={6}>
            <h2 className="fw-bold text-primary mb-3">
              Lung Transplant Surgery
            </h2>
            <p>
              Lung transplantation involves replacing one or both diseased lungs
              with healthy donor lungs. The procedure is performed under general
              anesthesia and may require cardiopulmonary bypass support.
            </p>
            <ul>
              <li>Single or double lung transplant</li>
              <li>Surgery duration: 6–8 hours</li>
              <li>Post-operative ICU monitoring</li>
              <li>Hospital stay: 2–3 weeks</li>
            </ul>
          </Col>
          <Col md={6} className="text-center">
            <img
              src={lungs1}
              alt="Lung transplant surgery"
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>
      </Container>

      {/* ================= POST-TRANSPLANT CARE ================= */}
      <Container className="my-5">
        <h2 className="fw-bold text-primary mb-3">
          Post-Transplant Care
        </h2>
        <p className="lead">
          Lifelong care is essential after lung transplantation to prevent
          rejection, infection, and chronic graft dysfunction.
        </p>

        <Row>
          <Col md={6}>
            <ul>
              <li>Immunosuppressive therapy to prevent rejection</li>
              <li>Regular bronchoscopy and lung biopsies</li>
              <li>Frequent pulmonary function monitoring</li>
              <li>Early detection of infections</li>
            </ul>
          </Col>

          <Col md={6}>
            <ul>
              <li>Pulmonary rehabilitation programs</li>
              <li>Strict avoidance of smoking and pollutants</li>
              <li>Vaccination and infection prevention strategies</li>
              <li>Lifelong medication adherence</li>
            </ul>
          </Col>
        </Row>
      </Container>

      {/* ================= STATISTICS ================= */}
      <Container className="my-5">
        <Row className="align-items-center">
          <Col md={6}>
            <h2 className="fw-bold text-primary mb-3">
              Statistical Analysis
            </h2>
            <p className="lead">
              Lung transplantation significantly improves survival and quality
              of life in patients with terminal respiratory failure.
            </p>
            <ul>
              <li>4,500+ lung transplants performed annually worldwide</li>
              <li>1-year survival rate: ~85%</li>
              <li>5-year survival rate: ~60%</li>
              <li>Major improvement in exercise capacity and oxygenation</li>
            </ul>
          </Col>
          <Col md={6} className="text-center">
            <img
              src={lungs2}
              alt="Lung transplant outcomes"
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default LungsPage;
