import React from "react";
import PageContainer from "../components/PageContainer";

function Terms() {
  return (
    <PageContainer title="Terms & Conditions" subtitle="Rules and guidelines for using the platform">
      <section className="mb-4">
        <h5 className="fw-semibold text-primary mb-2">Platform Usage</h5>
        <p className="text-muted">
          By using this system, you agree to provide accurate, complete, and up-to-date information.
          This platform is designed to assist in organ donor-recipient matching and does not replace
          professional medical judgment.
        </p>
      </section>

      <section className="mb-4">
        <h5 className="fw-semibold text-primary mb-2">Medical Responsibility</h5>
        <p className="text-muted">
          All matching results are advisory. Final medical decisions are the sole responsibility of
          authorized healthcare professionals.
        </p>
      </section>

      <section className="mb-4">
        <h5 className="fw-semibold text-primary mb-2">Data Privacy & Security</h5>
        <p className="text-muted">
          Personal and medical information is processed only for organ matching purposes and is stored
          securely in compliance with applicable healthcare and data protection regulations.
        </p>
      </section>

      <section className="mb-4">
        <h5 className="fw-semibold text-primary mb-2">Ethical Use</h5>
        <p className="text-muted">
          Misuse of the system, unauthorized access, or unethical behavior may result in account suspension
          or termination without prior notice.
        </p>
      </section>

      <section>
        <h5 className="fw-semibold text-primary mb-2">Service Updates</h5>
        <p className="text-muted">
          The platform may be updated or modified at any time. Continued use of the system implies acceptance
          of updated terms and conditions.
        </p>
      </section>
    </PageContainer>
  );
}

export default Terms;
