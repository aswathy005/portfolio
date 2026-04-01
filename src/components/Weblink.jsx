import React from "react";
import "./Card.css";

function Weblink({ title, image, link }) {

  const openProject = () => {
    window.open(link.trim(), "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="card-container"
      onClick={openProject}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && openProject()}
    >
      <div className="card-image-wrapper">
        <img src={image} alt={title} className="card-image" />
      </div>

      <h2 className="card-title">{title}</h2>
    </div>
  );
}

export default Weblink;
