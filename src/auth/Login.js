import { useState } from "react";
import { Spinner } from "react-bootstrap";
import authService from "../api/authService";


const LoginPage = () => {
  const [credentials, setCredentials] = useState({
    role: "Recipient",
    username: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Step 1: Verify username/password
    const response = await authService.login(credentials);
    setLoading(false);
    if (response.status === 200) {
      // Step 2: Backend sends OTP (via email/SMS)
      setOtpSent(true);
    } else {
      alert("Invalid credentials");
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    const response = await authService.verifyOtp({ username: credentials.username, otp });
    setLoading(false);
    if (response.status === 200) {
      setSuccess(true);
    } else {
      alert("Invalid OTP");
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5">
            <div className="card shadow-lg border-0 rounded-3">
              <div className="card-header bg-primary text-white text-center py-4">
                <h3 className="mb-1">Secure Login</h3>
                <p className="text-light small mb-0">
                  Please log in with your role and credentials
                </p>
              </div>

              <div className="card-body p-4">
                {!otpSent ? (
                  <form onSubmit={handleLogin}>
                    <div className="mb-3">
                      <label className="form-label fw-bold">Role</label>
                      <select
                        className="form-select"
                        name="role"
                        value={credentials.role}
                        onChange={handleChange}
                      >
                        <option>Admin</option>
                        <option>Donor</option>
                        <option>Recipient</option>
                      </select>
                    </div>

                    <div className="mb-3">
                      <label className="form-label fw-bold">Username / Email</label>
                      <input
                        type="text"
                        className="form-control"
                        name="username"
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label fw-bold">Password</label>
                      <input
                        type="password"
                        className="form-control"
                        name="password"
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <button className="btn btn-primary w-100" disabled={loading}>
                      {loading ? <Spinner animation="border" size="sm" /> : "Login"}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp}>
                    <div className="mb-3">
                      <label className="form-label fw-bold">Enter OTP</label>
                      <input
                        type="text"
                        className="form-control"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        required
                      />
                    </div>
                    <button className="btn btn-success w-100" disabled={loading}>
                      {loading ? <Spinner animation="border" size="sm" /> : "Verify OTP"}
                    </button>
                  </form>
                )}

                {success && (
                  <div className="alert alert-success mt-3 text-center">
                    ✅ Login successful! Redirecting to dashboard...
                  </div>
                )}
              </div>

              <div className="card-footer bg-light text-center small text-muted">
                All login attempts are logged for security. Use only authorized credentials.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;