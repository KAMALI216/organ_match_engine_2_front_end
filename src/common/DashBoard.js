import React from "react";
import './Dashboard.css';


const Dashboard = () => {
  const matches = [
    {
      patient: "#2847",
      donor: "#1923",
      organ: "Kidney",
      blood: "A+",
      priority: "Critical",
      location: "New York, NY",
      wait: "2 years, 3 months",
      compatibility: 98,
      color: "danger",
    },
    {
      patient: "#3156",
      donor: "#2041",
      organ: "Liver",
      blood: "O-",
      priority: "High",
      location: "Los Angeles, CA",
      wait: "1 year, 8 months",
      compatibility: 94,
      color: "warning",
    },
    {
      patient: "#1892",
      donor: "#1756",
      organ: "Heart",
      blood: "B+",
      priority: "Moderate",
      location: "Chicago, IL",
      wait: "3 years, 1 month",
      compatibility: 91,
      color: "info",
    },
  ];

  return (
    <div className="container-fluid p-4 dashboard-bg">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold">Match Dashboard</h4>
          <small className="text-muted">
            Real-time organ matching overview
          </small>
        </div>
        <div className="d-flex gap-3 align-items-center">
          <span className="badge rounded-pill bg-danger-subtle text-danger px-3 py-2">
            ● 3 Critical Cases
          </span>
          <button className="btn btn-primary">View All Matches</button>
        </div>
      </div>

      {/* Stats */}
      <div className="row g-3 mb-4">
        <StatCard title="Active Recipients" value="1,247" icon="bi-people" />
        <StatCard title="Available Donors" value="89" icon="bi-heart" />
        <StatCard title="Pending Matches" value="23" icon="bi-activity" />
        <StatCard title="Today's Matches" value="7" icon="bi-check-circle" />
      </div>

      {/* Priority Matches */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="fw-bold mb-3">Priority Matches</h5>

          {matches.map((m, i) => (
            <div
              key={i}
              className="d-flex justify-content-between align-items-center border rounded p-3 mb-3"
            >
              <div className="d-flex gap-3 align-items-center">
                <div className="icon-circle">
                  <i className="bi bi-heart"></i>
                </div>
                <div>
                  <div className="fw-semibold">
                    Patient {m.patient} ← Donor {m.donor}
                  </div>
                  <div className="d-flex gap-2 mt-1">
                    <span className="badge bg-primary">{m.organ}</span>
                    <span className="badge bg-secondary">{m.blood}</span>
                    <span className={`badge bg-${m.color}`}>
                      {m.priority}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-muted small">
                <i className="bi bi-geo-alt me-1"></i>
                {m.location}
                <span className="ms-3">
                  <i className="bi bi-clock me-1"></i>
                  {m.wait}
                </span>
              </div>

              <div className="text-end">
                <div className="text-muted small">Compatibility</div>
                <div className="fw-bold text-success">
                  {m.compatibility}%
                </div>
              </div>

              <button className="btn btn-outline-primary">
                Review <i className="bi bi-arrow-up-right"></i>
              </button>
            </div>
          ))}

          <div className="d-flex justify-content-between align-items-center mt-3">
            <small className="text-warning">
              <i className="bi bi-exclamation-triangle me-1"></i>
              12 additional matches require attention
            </small>
            <button className="btn btn-link">Load More</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon }) => (
  <div className="col-md-3">
    <div className="card shadow-sm h-100">
      <div className="card-body d-flex align-items-center gap-3">
        <i className={`bi ${icon} fs-3 text-primary`}></i>
        <div>
          <div className="text-muted small">{title}</div>
          <h5 className="fw-bold mb-0">{value}</h5>
        </div>
      </div>
    </div>
  </div>
);

export default Dashboard;
