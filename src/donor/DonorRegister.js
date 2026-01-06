import { useState } from "react";
import donorService from "../api/donorService";
import { Spinner } from "react-bootstrap";

const DonorRegister = () => {
  const [donor, setDonor] = useState({
    name: "",
    age: "",
    gender: "",
    bloodGroup: "",
    contact: "",
    location: "",
    medicalStatus: "",
    consent: false
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setDonor({ ...donor, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await donorService.registerDonor(donor);
    setLoading(false);
    setSuccess(true);
  };

  return (
    <div className="min-vh-100 d-flex align-items-center bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-lg border-0 rounded-3">
              <div className="card-header bg-primary text-white text-center py-4">
                <h3 className="mb-1">Donor Registration</h3>
                <p className="text-light small mb-0">
                  Join the mission to save lives through organ donation.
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
                        min="18"
                        max="80"
                        name="age"
                        placeholder="Age"
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="gender" className="form-label fw-bold">
                        Gender
                      </label>
                      <select
                        id="gender"
                        className="form-select"
                        name="gender"
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select gender</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Medical Details */}
                  <h5 className="mt-4 mb-3 text-secondary">Medical Details</h5>
                  <div className="row">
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
                    <div className="col-md-6 mb-3">
                      <label htmlFor="contact" className="form-label fw-bold">
                        Contact Number
                      </label>
                      <input
                        id="contact"
                        className="form-control"
                        type="tel"
                        name="contact"
                        placeholder="10-digit mobile number"
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="row">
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
                        <option>Delhi</option>
                      </select>
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="medicalStatus" className="form-label fw-bold">
                        Medical Status
                      </label>
                      <select
                        id="medicalStatus"
                        className="form-select"
                        name="medicalStatus"
                        onChange={handleChange}
                      >
                        <option value="">Select status</option>
                        <option>Healthy</option>
                        <option>Under Treatment</option>
                        <option>Recovered</option>
                      </select>
                    </div>
                  </div>

                  {/* Consent */}
                  <h5 className="mt-4 mb-3 text-secondary">Consent</h5>
                  <div className="form-check mb-4">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="consent"
                      name="consent"
                      onChange={handleChange}
                      required
                    />
                    <label className="form-check-label small" htmlFor="consent">
                      I confirm that I have read the terms and consent to donate my organs.
                    </label>
                  </div>

                  <button className="btn btn-success w-100 py-2" disabled={loading}>
                    {loading ? <Spinner animation="border" size="sm" /> : "Register as Donor"}
                  </button>
                </form>

                {success && (
                  <div className="alert alert-success mt-3 text-center">
                    🎉 Donor registered successfully!
                  </div>
                )}
              </div>

              <div className="card-footer bg-light text-center small text-muted">
                Your information is kept confidential and used only for donor matching.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonorRegister;