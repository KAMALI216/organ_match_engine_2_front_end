import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Image } from "react-bootstrap";
import "./OrganGallery.css";

import kidney from "../images/organ1_kidney.jpg";
import heart from "../images/organ2_heart.jpg";
import liver from "../images/organ3_liver.jpg";
import lungs from "../images/organ4_lungs.jpg";
import cornea from "../images/organ5_cornea.jpg";
import pancreas from "../images/organ6_pancreas.jpg";

// Add analysis images
import transplantation1 from "../images/transplantation1.png";
import transplantation2 from "../images/transplantation2.jpg";

const organs = [
  { id: "organ1", name: "Kidney", img: kidney, path: "/organs/kidney" },
  { id: "organ2", name: "Heart", img: heart, path: "/organs/heart" },
  { id: "organ3", name: "Liver", img: liver, path: "/organs/liver" },
  { id: "organ4", name: "Lungs", img: lungs, path: "/organs/lungs" },
  { id: "organ5", name: "Cornea", img: cornea, path: "/organs/cornea" },
  { id: "organ6", name: "Pancreas", img: pancreas, path: "/organs/pancreas" },
];

const OrganGallery = () => {
  return (
    <main>
      {/* Intro Section */}
      <section className="py-5 bg-light">
        <Container>
          <h1 className="text-center mb-4">Organ Transplantation</h1>
          <p className="lead text-center">
            Organ transplantation is a life-saving medical procedure that replaces
            a failing organ with a healthy one from a donor.
          </p>
          <p className="text-center">
            It offers hope and improved quality of life to patients with end-stage
            organ failure.
          </p>
          <p className="text-center">
            Success depends on timely matching, surgical expertise, and
            post-transplant care.
          </p>
          <p className="text-center">
            Ethical allocation and transparency are essential to ensure fairness
            and trust in the system.
          </p>
        </Container>
      </section>

      {/* Organ Gallery Section */}
      <section className="py-5 bg-dark">
        <Container>
          <h2 className="text-center text-light mb-4">Available Organs</h2>
          <Row className="g-4 justify-content-center">
            {organs.map((organ) => (
              <Col
                key={organ.id}
                xs={6}
                sm={4}
                md={3}
                lg={2}
                className="d-flex justify-content-center"
              >
                <Card
                  as={Link}
                  to={organ.path}
                  className="organ-card text-decoration-none text-center"
                >
                  <div className="organ-img-wrapper">
                    <Card.Img
                      src={organ.img}
                      alt={organ.name}
                      className="organ-card-img"
                    />
                  </div>
                  <Card.Body className="py-2">
                    <Card.Title className="h6 mb-0 text-dark">
                      {organ.name}
                    </Card.Title>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Data Analysis Section */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-center mb-4">Data Analysis</h2>

          {/* Organ-wise percentage analysis */}
          <Row className="align-items-center mb-5">
            <Col md={6}>
              <h4>Organ-wise Transplantation Rate</h4>
              <p>
                This chart shows the percentage contribution of each organ to the
                overall transplantation rate. Kidneys typically account for the
                majority, followed by liver, heart, lungs, pancreas, and cornea.
              </p>
            </Col>
            <Col md={6} className="text-center">
              <Image
                src={transplantation1}
                alt="Organ-wise transplantation percentage"
                fluid
                rounded
              />
            </Col>
          </Row>

          {/* General transplantation analysis */}
          <Row className="align-items-center">
            <Col md={6} className="text-center">
              <Image
                src={transplantation2}
                alt="General transplantation analysis"
                fluid
                rounded
              />
            </Col>
            <Col md={6}>
              <h4>General Analysis of Organ Transplantation</h4>
              <p>
                Overall transplantation trends highlight the growing demand for
                organs worldwide. Advances in surgical techniques and
                immunosuppressive therapy have improved survival rates, while
                policy frameworks aim to ensure equitable access.
              </p>
              <p>
                The data reflects both medical progress and the ongoing challenge
                of organ shortages, emphasizing the need for awareness and donor
                registration.
              </p>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
};

export default OrganGallery;