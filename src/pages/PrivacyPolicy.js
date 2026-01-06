import React from "react";
import PageContainer from "../components/PageContainer";

function PrivacyPolicy() {
  return (
    <PageContainer title="Privacy Policy" subtitle="How we handle your data and privacy">
      <section className="mb-4">
        <p className="text-muted">
          We take your privacy seriously. All personal and medical information provided to
          the Organ Donation Match Engine is stored securely and only used for organ
          matching purposes. We comply with applicable privacy regulations and healthcare
          data protection laws.
        </p>
      </section>

      <section className="mb-4">
        <p className="text-muted">
          Users have the right to request access, corrections, or deletion of their personal
          information at any time. Sharing login credentials or unauthorized access is strictly
          prohibited.
        </p>
      </section>
    </PageContainer>
  );
}

export default PrivacyPolicy;
