import { Container, Row, Col, Button, Card } from "react-bootstrap";
import "./KidneyPage.css";

import bgImage from "../../images/bg_image1.jpg";
import pancreas1 from "../../images/pancreas1.jpg";
import pancreas2 from "../../images/pancreas2.jpg";

const PancreasPage = () => {
  return (
    <div className="pancreas-page">
      {/* Hero */}
      <header
        className="hero-section d-flex align-items-center justify-content-center text-center"
        style={{
          backgroundImage: `url(${bgImage})`,
          height: "60vh",
        }}
      >
        <div className="overlay"></div>
        <div className="hero-content">
          <h1 className="text-white fw-bold display-4">
            Pancreas Transplantation
          </h1>
          <p className="text-light lead">
            Restoring natural insulin production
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

      {/* About */}
      <Container className="my-5">
        <h2 className="fw-bold text-primary mb-3">
          About Pancreas & Disorders
        </h2>
        <p className="lead">
          The pancreas regulates blood sugar and digestion.
          Transplantation is primarily indicated for severe diabetes
          with life-threatening complications.
        </p>
        <ul>
          <li>Type 1 diabetes mellitus</li>
          <li>Severe hypoglycemia unawareness</li>
          <li>Diabetic nephropathy (with kidney transplant)</li>
          <li>Pancreatic failure after surgery</li>
        </ul>
      </Container>

      {/* Evaluation */}
      <section className="section section-alt my-5">
        <Container>
          <h2 className="fw-bold text-primary text-center mb-4">
            Pre-Transplant Evaluation
          </h2>
          <Row className="g-4">
            <Col md={4}>
              <Card className="care-card h-100">
                <Card.Body>
                  <h5>Endocrine Assessment</h5>
                  <ul>
                    <li>Glycemic control analysis</li>
                    <li>Insulin dependency evaluation</li>
                    <li>Diabetes complication review</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="care-card h-100">
                <Card.Body>
                  <h5>Cardiac & Vascular Tests</h5>
                  <ul>
                    <li>Coronary artery screening</li>
                    <li>Peripheral vascular evaluation</li>
                    <li>High-risk surgical assessment</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="care-card h-100">
                <Card.Body>
                  <h5>Combined Transplant Planning</h5>
                  <ul>
                    <li>Simultaneous pancreas-kidney option</li>
                    <li>Donor organ suitability</li>
                    <li>Immunologic compatibility</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Surgery */}
      <Container className="my-5 bg-light p-4 rounded">
        <Row className="align-items-center">
          <Col md={6}>
            <h2 className="fw-bold text-primary mb-3">
              Pancreas Transplant Surgery
            </h2>
            <p>
              A donor pancreas is implanted without removing the native pancreas.
              It enables insulin independence in selected patients.
            </p>
            <ul>
              <li>Surgery duration: 4–6 hours</li>
              <li>Often combined with kidney transplant</li>
              <li>ICU monitoring required</li>
            </ul>
          </Col>
          <Col md={6} className="text-center">
            <img
              src={pancreas1}
              alt="Pancreas Transplant"
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>
      </Container>

      {/* Post Care */}
      <Container className="my-5">
        <h2 className="fw-bold text-primary mb-3">
          Post-Transplant Care
        </h2>
        <Row>
          <Col md={6}>
            <ul>
              <li>Lifelong immunosuppression</li>
              <li>Blood glucose and enzyme monitoring</li>
              <li>Rejection surveillance</li>
            </ul>
          </Col>
          <Col md={6}>
            <ul>
              <li>Dietary regulation</li>
              <li>Infection prevention</li>
              <li>Strict medication adherence</li>
            </ul>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default PancreasPage;
