import { Container, Row, Col, Button, Card } from "react-bootstrap";
import "./KidneyPage.css";

import bgImage from "../../images/bg_image1.jpg";
import liver1 from "../../images/liver1.jpg";
import liver2 from "../../images/liver2.png";

const LiverPage = () => {
  return (
    <div className="liver-page">
      {/* Hero Section */}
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
            Liver Transplantation
          </h1>
          <p className="text-light lead">
            A definitive treatment for end-stage liver disease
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

      {/* About Liver */}
      <Container className="my-5">
        <h2 className="fw-bold text-primary mb-3">
          About Liver & Liver Diseases
        </h2>
        <p className="lead">
          The liver is a vital metabolic organ responsible for detoxification,
          protein synthesis, bile production, and nutrient storage.  
          Severe liver damage leads to life-threatening complications.
        </p>
        <ul>
          <li>Cirrhosis due to alcohol or viral hepatitis</li>
          <li>Acute liver failure</li>
          <li>Non-alcoholic fatty liver disease (NAFLD)</li>
          <li>Hepatocellular carcinoma</li>
          <li>Genetic metabolic liver disorders</li>
        </ul>
      </Container>

      {/* Pre-Transplant Evaluation */}
      <section className="section section-alt my-5">
        <Container>
          <h2 className="fw-bold text-primary text-center mb-4">
            Pre-Transplant Evaluation
          </h2>
          <p>Pre-transplantation involves evaluating the severity of liver disease and determining transplant eligibility.
             Patients undergo blood tests, imaging, and donor compatibility assessments. 
            This phase also includes counseling and wait-list registration.</p>
          <Row className="g-4">
            <Col md={4}>
              <Card className="care-card h-100">
                <Card.Body>
                  <h5>Medical Assessment</h5>
                  
                  <ul>
                    <li>Liver function and coagulation tests</li>
                    <li>Imaging (CT/MRI) for liver anatomy</li>
                    <li>Infection and cancer screening</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="care-card h-100">
                <Card.Body>
                  <h5>Donor Matching</h5>
                  <ul>
                    <li>Blood group compatibility</li>
                    <li>Size and graft volume assessment</li>
                    <li>Living or deceased donor selection</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="care-card h-100">
                <Card.Body>
                  <h5>Psychosocial Evaluation</h5>
                  <ul>
                    <li>Substance abstinence assessment</li>
                    <li>Mental readiness for lifelong care</li>
                    <li>Support system evaluation</li>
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
              Liver Transplant Surgery
            </h2>
            <p>Liver transplantation is a life-saving surgical procedure performed for patients with end-stage liver disease or acute liver failure. 
                    It involves replacing a diseased liver with a healthy liver from a deceased or living donor.
                     Advances in surgical techniques and immunosuppressive therapy have significantly improved long-term survival and quality of life for recipients.</p>
            <ul>
              <li>Surgery duration: 6–12 hours</li>
              <li>ICU stay required post-operation</li>
              <li>Hospital stay: 2–3 weeks</li>
            </ul>
          </Col>
          <Col md={6} className="text-center">
            <img
              src={liver1}
              alt="Liver Transplant"
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>
      </Container>

      {/* Post-Transplant Care */}
      <Container className="my-5">
        <h2 className="fw-bold text-primary mb-3">
          Post-Transplant Care
        </h2>
        <p>Post-transplantation focuses on recovery and preventing organ rejection. 
          Patients must take lifelong immunosuppressive medications and attend regular follow-ups.
           Continuous monitoring helps ensure long-term graft and patient survival.</p>
        <Row>
          <Col md={6}>
            <ul>
              <li>Lifelong immunosuppressive therapy</li>
              <li>Regular liver enzyme monitoring</li>
              <li>Infection prevention protocols</li>
            </ul>
          </Col>
          <Col md={6}>
            <ul>
              <li>Strict alcohol abstinence</li>
              <li>Balanced nutrition and exercise</li>
              <li>Medication compliance</li>
            </ul>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default LiverPage;
