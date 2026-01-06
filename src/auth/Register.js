import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  return (
    <div className="container text-center mt-5">
      <h2 className="fw-bold mb-4">Register As</h2>

      <div className="d-flex justify-content-center gap-4">
        <button
          className="btn btn-primary btn-lg px-5"
          onClick={() => navigate("/donor/register")}
        >
          🩸 Donor Registration
        </button>

        <button
          className="btn btn-success btn-lg px-5"
          onClick={() => navigate("/recipient/register")}
        >
          🧑‍⚕️ Recipient Registration
        </button>
      </div>
    </div>
  );
}

export default Register;
