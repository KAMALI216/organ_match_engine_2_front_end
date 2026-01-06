import { useState } from "react";
import recipientService from "../api/recipientService";
import { Spinner } from "react-bootstrap";

const RecipientRegister = () => {
  const [recipient, setRecipient] = useState({
    name: "",
    age: "",
    bloodGroup: "",
    organNeeded: "",
    urgencyLevel: "",
    hospital: "",
    location: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setRecipient({ ...recipient, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await recipientService.registerRecipient(recipient);
    setLoading(false);
    setSuccess(true);
  };

  return (
    <div className="min-vh-100 d-flex align-items-center bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-lg border-0 rounded-3">
              <div className="card-header bg-info text-white text-center py-4">
                <h3 className="mb-1">Recipient Registration</h3>
                <p className="text-light small mb-0">
                  Register to be considered for organ matching.
                </p>
              </div>

              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  {/* Personal Details */}
                  <h5 className="mb-3 text-secondary">Personal Details</h5>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label fw-bold">
                      Full Name
                    </label>
                    <input
                      id="name"
                      className="form-control"
                      name="name"
                      placeholder="Enter your full name"
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="age" className="form-label fw-bold">
                        Age
                      </label>
                      <input
                        id="age"
                        className="form-control"
                        type="number"
                        name="age"
                        placeholder="Age"
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="bloodGroup" className="form-label fw-bold">
                        Blood Group
                      </label>
                      <select
                        id="bloodGroup"
                        className="form-select"
                        name="bloodGroup"
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select blood group</option>
                        <option>O+</option><option>O-</option>
                        <option>A+</option><option>A-</option>
                        <option>B+</option><option>B-</option>
                        <option>AB+</option><option>AB-</option>
                      </select>
                    </div>
                  </div>

                  {/* Medical Needs */}
                  <h5 className="mt-4 mb-3 text-secondary">Medical Needs</h5>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="organNeeded" className="form-label fw-bold">
                        Organ Needed
                      </label>
                      <select
                        id="organNeeded"
                        className="form-select"
                        name="organNeeded"
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select organ</option>
                        <option>Kidney</option>
                        <option>Liver</option>
                        <option>Heart</option>
                        <option>Lungs</option>
                        <option>Pancreas</option>
                      </select>
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="urgencyLevel" className="form-label fw-bold">
                        Urgency Level
                      </label>
                      <select
                        id="urgencyLevel"
                        className="form-select"
                        name="urgencyLevel"
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select urgency</option>
                        <option value="1">1 - Low</option>
                        <option value="2">2</option>
                        <option value="3">3 - Medium</option>
                        <option value="4">4</option>
                        <option value="5">5 - Critical</option>
                      </select>
                    </div>
                  </div>

                  {/* Hospital Info */}
                  <h5 className="mt-4 mb-3 text-secondary">Hospital Information</h5>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="hospital" className="form-label fw-bold">
                        Hospital
                      </label>
                      <select
                        id="hospital"
                        className="form-select"
                        name="hospital"
                        onChange={handleChange}
                      >
                        <option value="">Select hospital</option>
                        <option>City Hospital</option>
                        <option>Apollo Hospital</option>
                        <option>Government Medical College</option>
                      </select>
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="location" className="form-label fw-bold">
                        Location
                      </label>
                      <select
                        id="location"
                        className="form-select"
                        name="location"
                        onChange={handleChange}
                      >
                        <option value="">Select city</option>
                        <option>Chennai</option>
                        <option>Bangalore</option>
                        <option>Mumbai</option>
                      </select>
                    </div>
                  </div>

                  <button className="btn btn-primary w-100 py-2" disabled={loading}>
                    {loading ? <Spinner animation="border" size="sm" /> : "Register Recipient"}
                  </button>
                </form>

                {success && (
                  <div className="alert alert-success mt-3 text-center">
                    🎉 Recipient registered successfully!
                  </div>
                )}
              </div>

              <div className="card-footer bg-light text-center small text-muted">
                Your information is confidential and used only for organ matching.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipientRegister;