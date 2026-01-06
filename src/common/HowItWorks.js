import React from "react";
import "./HowItWorks.css";

const HowItWorks = () => {
  return (
    <div className="how-it-works">

      {/* ===== SECTION 1 ===== */}
      <section className="hiw-timeline">
        <h2 className="hiw-title">How the <span>Match Engine</span> Works</h2>
        <p className="hiw-subtitle">
          A streamlined, intelligent workflow designed to save critical time
          and maximize transplant success.
        </p>

        <div className="hiw-steps">

          <div className="hiw-card">
            <div className="hiw-icon">📋</div>
            <h3>Data Collection</h3>
            <p>
              Securely gather donor and recipient information including
              blood type, medical history, and organ requirements.
            </p>
          </div>

          <div className="hiw-card">
            <div className="hiw-icon">🤖</div>
            <h3>AI Matching</h3>
            <p>
              Advanced algorithms analyze compatibility, urgency,
              and geographic proximity to identify optimal matches.
            </p>
          </div>

          <div className="hiw-card">
            <div className="hiw-icon">🔔</div>
            <h3>Instant Notification</h3>
            <p>
              Matched recipients and care teams receive immediate,
              actionable alerts with full medical context.
            </p>
          </div>

          <div className="hiw-card">
            <div className="hiw-icon">🚑</div>
            <h3>Coordinated Transport</h3>
            <p>
              Smart logistics coordination ensures organs arrive
              safely within critical viability windows.
            </p>
          </div>

        </div>
      </section>

      {/* ===== SECTION 2 ===== */}
      <section className="hiw-features">
        <h2 className="hiw-title">
          Intelligent Features for <span>Life-Saving Decisions</span>
        </h2>
        <p className="hiw-subtitle">
          Designed with clinicians, powered by data, trusted in critical moments.
        </p>

        <div className="hiw-features-grid">

          <div className="hiw-card">
            <div className="hiw-icon">⚡</div>
            <h3>Real-Time Matching</h3>
            <p>
              Instantly adapts to changing donor and recipient conditions
              without manual intervention.
            </p>
          </div>

          <div className="hiw-card">
            <div className="hiw-icon">🌍</div>
            <h3>Geographic Optimization</h3>
            <p>
              Intelligent routing reduces transport time while preserving
              organ viability.
            </p>
          </div>

          <div className="hiw-card">
            <div className="hiw-icon">🔒</div>
            <h3>Secure & Compliant</h3>
            <p>
              HIPAA-compliant, encrypted data handling ensures trust
              and regulatory compliance.
            </p>
          </div>

          <div className="hiw-card">
            <div className="hiw-icon">📊</div>
            <h3>Priority Scoring</h3>
            <p>
              Fair and transparent allocation based on urgency,
              compatibility, and wait time.
            </p>
          </div>

          <div className="hiw-card">
            <div className="hiw-icon">🏥</div>
            <h3>Multi-Center Coordination</h3>
            <p>
              Seamlessly connects hospitals and transplant centers
              across regions.
            </p>
          </div>

          <div className="hiw-card">
            <div className="hiw-icon">🔄</div>
            <h3>Continuous Updates</h3>
            <p>
              Live status tracking keeps all stakeholders informed
              at every step.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default HowItWorks;
