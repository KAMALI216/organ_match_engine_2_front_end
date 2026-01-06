import { useEffect, useState } from "react";
import organService from "../api/organService";

const OrganDisplay = () => {
  const [organs, setOrgans] = useState([]);

  useEffect(() => {
    organService.getAllOrgans()
      .then(res => setOrgans(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-4">Available Organs</h3>

      <div className="row">
        {organs.map((organ) => (
          <div key={organ.organId} className="col-md-4 mb-4">
            <div className="card shadow h-100">
              <div className="card-body">

                <h5 className="card-title text-danger">
                  🫀 {organ.organType}
                </h5>

                <p><strong>Blood Group:</strong> {organ.bloodGroup}</p>
                <p><strong>Status:</strong> 
                  <span className={
                    organ.status === "AVAILABLE" ? "text-success" :
                    organ.status === "MATCHED" ? "text-warning" :
                    "text-secondary"
                  }>
                    {" "}{organ.status}
                  </span>
                </p>

                <p><strong>Donor:</strong> {organ.donor?.name}</p>
                <p><strong>Location:</strong> {organ.donor?.location}</p>

                {organ.matchScore && (
                  <p><strong>Match Score:</strong> {organ.matchScore}</p>
                )}

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrganDisplay;
