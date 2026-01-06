import React from "react";

function PageHeader({ title, subtitle, bgColor }) {
  return (
    <header className={`text-white text-center py-5 bg-${bgColor}`}>
      <h1 className="display-4">{title}</h1>
      {subtitle && <p className="lead">{subtitle}</p>}
    </header>
  );
}

export default PageHeader;
