import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./KidneyPage.css";

import bgImage from "../../images/bg_image1.jpg";
import eye1 from "../../images/eye1.jpg";
import eye2 from "../../images/eye2.jpg";

const CorneaPage = () => {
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
            Cornea Transplantation
          </h1>
          <p className="text-light lead">
            Restoring vision through advanced corneal tissue replacement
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

      {/* ================= ABOUT CORNEA ================= */}
      <Container className="my-5">
        <Row>
          <Col>
            <h2 className="fw-bold text-primary mb-3">
              About the Cornea & Corneal Disorders
            </h2>
            <p className="lead">
              The cornea is the transparent, dome-shaped surface at the front of
              the eye that plays a critical role in focusing vision. Damage or
              disease affecting the cornea can severely impair visual clarity
              and quality of life. When medical or laser treatments fail, corneal
              transplantation offers a highly effective surgical solution.
            </p>
            <ul>
              <li>Keratoconus</li>
              <li>Corneal scarring due to trauma or infection</li>
              <li>Fuchs’ endothelial dystrophy</li>
              <li>Corneal ulcers and infections</li>
              <li>Failed previous corneal grafts</li>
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
              Detailed ocular assessment ensures optimal visual outcomes and
              graft survival.
            </p>
          </div>

          <Row className="g-4">
            <Col md={4}>
              <Card className="care-card h-100">
                <Card.Body>
                  <h5 className="care-title">Ophthalmic Assessment</h5>
                  <ul className="care-list">
                    <li>Slit-lamp biomicroscopy</li>
                    <li>Corneal topography and pachymetry</li>
                    <li>Endothelial cell count analysis</li>
                    <li>Retinal and optic nerve evaluation</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="care-card h-100">
                <Card.Body>
                  <h5 className="care-title">Donor Tissue Evaluation</h5>
                  <ul className="care-list">
                    <li>Corneal clarity and thickness assessment</li>
                    <li>Endothelial viability testing</li>
                    <li>Screening for transmissible infections</li>
                    <li>Quality grading of donor tissue</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="care-card h-100">
                <Card.Body>
                  <h5 className="care-title">Patient Counseling</h5>
                  <ul className="care-list">
                    <li>Visual expectations post-surgery</li>
                    <li>Graft rejection risk discussion</li>
                    <li>Post-operative care compliance</li>
                    <li>Follow-up schedule planning</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= CORNEA TRANSPLANT SURGERY ================= */}
      <Container className="my-5 bg-light p-4 rounded">
        <Row className="align-items-center">
          <Col md={6}>
            <h2 className="fw-bold text-primary mb-3">
              Corneal Transplant Surgery
            </h2>
            <p>
              Corneal transplantation involves replacing diseased corneal tissue
              with healthy donor tissue. Depending on the condition, partial or
              full-thickness procedures may be performed using advanced
              microsurgical techniques.
            </p>
            <ul>
              <li>Penetrating keratoplasty (PK)</li>
              <li>Deep anterior lamellar keratoplasty (DALK)</li>
              <li>Descemet’s membrane endothelial keratoplasty (DMEK)</li>
              <li>Outpatient or short-stay procedure</li>
            </ul>
          </Col>
          <Col md={6} className="text-center">
            <img
              src={eye1}
              alt="Corneal transplant surgery"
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
          Post-operative care focuses on graft survival, visual recovery, and
          prevention of rejection or infection.
        </p>

        <Row>
          <Col md={6}>
            <ul>
              <li>Topical immunosuppressive and steroid eye drops</li>
              <li>Regular slit-lamp examinations</li>
              <li>Monitoring for graft rejection signs</li>
              <li>Control of intraocular pressure</li>
            </ul>
          </Col>

          <Col md={6}>
            <ul>
              <li>Avoid eye rubbing or trauma</li>
              <li>Protective eyewear usage</li>
              <li>Strict medication compliance</li>
              <li>Long-term follow-up visits</li>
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
              Corneal transplantation is one of the most successful transplant
              procedures, offering significant visual improvement.
            </p>
            <ul>
              <li>Over 180,000 corneal transplants performed annually worldwide</li>
              <li>Success rate exceeds 90% in many cases</li>
              <li>Visual improvement observed within months</li>
              <li>Low long-term graft rejection rates</li>
            </ul>
          </Col>
          <Col md={6} className="text-center">
            <img
              src={eye2}
              alt="Corneal transplant outcomes"
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default CorneaPage;
