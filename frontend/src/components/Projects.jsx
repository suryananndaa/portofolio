import { useState } from "react";

// UCUP (6 foto)
import ucup from "../assets/ucup.jpg";
import ucup1 from "../assets/ucup1.jpg";
import ucup2 from "../assets/ucup2.jpg";
import ucup3 from "../assets/ucup3.jpg";
import ucup4 from "../assets/ucup4.jpg";
import ucup5 from "../assets/ucup5.jpg";

// BENGKEL (3 foto)
import bengkel from "../assets/bengkel.jpg";
import bengkel1 from "../assets/bengkel1.jpg";
import bengkel2 from "../assets/bengkel2.jpg";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Ucup Menjelajahi Nusantara",
      tech: "React, Node.js",
      description:
        "Game survival berbasis web di mana pemain menjelajahi Nusantara, mengelola kebutuhan hidup, berdagang, serta menyelesaikan quest untuk mendapatkan benefit.",
      link: "https://tolongakubutuhmedkit.netlify.app/",
      images: [ucup, ucup1, ucup2, ucup3, ucup4, ucup5]
    },
    {
      id: 2,
      title: "Website Bengkel & Booking Servis",
      tech: "React, Node.js",
      description:
        "Website company profile bengkel dengan fitur booking servis untuk user dan dashboard admin untuk manajemen barang serta operasional bengkel.",
      link: "https://uas-awp-mu.vercel.app/",
      images: [bengkel, bengkel1, bengkel2]
    }
  ];

  return (
    <section id="projects" className="py-5">
      <div className="container">
        <h2 className="section-title mb-4">Projects</h2>

        <div className="row">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================
   PROJECT CARD
========================= */
function ProjectCard({ project }) {
  const [activeImage, setActiveImage] = useState(0);

  const nextImage = (e) => {
    e.preventDefault(); // supaya gak langsung buka link
    setActiveImage((prev) =>
      prev === project.images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="col-md-6 mb-4">
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="project-card"
      >
        <div className="project-card-inner">

          {/* IMAGE */}
<div className="project-image-wrapper">
  <img
    src={project.images[activeImage]}
    alt={project.title}
    className="project-image"
  />

  {/* PREV */}
  <button
    type="button"
    className="nav-btn prev"
    onClick={(e) => {
      e.preventDefault();
      e.stopPropagation();
      setActiveImage(
        activeImage === 0
          ? project.images.length - 1
          : activeImage - 1
      );
    }}
  >
    ‹
  </button>

  {/* NEXT */}
  <button
    type="button"
    className="nav-btn next"
    onClick={(e) => {
      e.preventDefault();
      e.stopPropagation();
      setActiveImage(
        (activeImage + 1) % project.images.length
      );
    }}
  >
    ›
  </button>
</div>

          <h5 className="project-title">{project.title}</h5>
          <span className="project-tech">{project.tech}</span>

          <p className="project-description">
            {project.description}
          </p>

          <span className="project-link">View Project →</span>
        </div>
      </a>
    </div>
  );
}

export default Projects;