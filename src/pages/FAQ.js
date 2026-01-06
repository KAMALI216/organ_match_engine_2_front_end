import React from "react";
import PageHeader from "../components/PageHeader";

function FAQ() {
  const faqs = [
    {
      question: "How does the Organ Donation Match Engine work?",
      answer: `The system automatically matches donors and recipients based on medical compatibility, urgency, and location. 
It evaluates blood group, organ type, and patient priority to ensure optimal matches. 
Hospitals are notified instantly to reduce waiting time.`,
    },
    {
      question: "Is my personal and medical data safe?",
      answer: `All data is securely stored and encrypted following healthcare privacy regulations. 
Only authorized medical personnel can access relevant information. 
The system ensures compliance with data protection laws.`,
    },
    {
      question: "Can I register as a donor or recipient online?",
      answer: `Yes, users can register directly through the platform. 
Donors can provide organ details, and recipients can submit their requirements. 
Hospitals verify and manage registrations securely.`,
    },
    {
      question: "Does the system guarantee a successful transplant?",
      answer: `No system can guarantee a successful transplantation. 
The engine provides advisory matches to support medical decisions. 
Final responsibility lies with qualified healthcare professionals.`,
    },
    {
      question: "What happens in case of system updates or downtime?",
      answer: `The platform may undergo maintenance or updates for improved performance. 
Users are notified in advance when possible. 
Critical functions continue to operate within hospitals even during updates.`,
    },
  ];

  return (
    <div className="faq-page min-vh-100 bg-light py-5">
      {/* Page Header */}
      <div className="text-center py-5" style={{ backgroundColor: '#cce5ff' }}>
        <h1 className="display-4">Frequently Asked Questions</h1>
        <p className="lead">Organ Donation Match Engine</p>
      </div>

      <div className="container mt-4">
        <div className="accordion" id="faqAccordion">
          {faqs.map((faq, index) => (
            <div className="accordion-item" key={index}>
              <h2 className="accordion-header" id={`heading${index}`}>
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#collapse${index}`}
                  aria-expanded="false"
                  aria-controls={`collapse${index}`}
                >
                  {faq.question}
                </button>
              </h2>
              <div
                id={`collapse${index}`}
                className="accordion-collapse collapse"
                aria-labelledby={`heading${index}`}
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  {faq.answer.split("\n").map((line, i) => (
                    <p key={i} className="mb-2">{line}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FAQ;
