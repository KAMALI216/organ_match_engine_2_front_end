import React from "react";
import PageContainer from "../components/PageContainer";

function EthicalGuidelines() {
  return (
    <PageContainer title="Ethical Guidelines" subtitle="How we maintain fairness and integrity">
      <section className="mb-4">
        <p className="text-muted">
          Our platform strictly follows ethical guidelines in organ donation. All matches are generated
          transparently and without bias. No individual or institution has undue influence over allocation.
        </p>
      </section>

      <section className="mb-4">
        <p className="text-muted">
          Donors and recipients are treated with respect, privacy, and dignity. We maintain a fair,
          secure, and compliant process in accordance with medical ethics and laws.
        </p>
      </section>

      <section>
        <p className="text-muted">
          Any misuse or breach of ethical principles may result in immediate revocation of access
          and reporting to relevant authorities.
        </p>
      </section>
    </PageContainer>
  );
}

export default EthicalGuidelines;
