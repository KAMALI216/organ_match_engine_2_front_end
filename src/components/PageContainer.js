import React from "react";

function PageContainer({ title, subtitle, children }) {
  return (
    <div className="min-vh-100 d-flex flex-column" style={{ backgroundColor: "#eef6ff" }}>
      <header className="py-5 border-bottom bg-white">
        <div className="container text-center">
          <h1 className="fw-bold display-6 text-dark">{title}</h1>
          {subtitle && <p className="text-muted mt-2">{subtitle}</p>}
        </div>
      </header>

      <main className="container flex-grow-1 my-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4 p-md-5">{children}</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default PageContainer;
