import { useEffect, useState } from "react";
import profileImg from "../assets/muka.png";


function Hero() {
  const words = ["Frontend", "Backend"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="hero-bg vh-100 d-flex align-items-center"
    >
      <div className="container">
        <div className="row align-items-center">

          {/* TEXT */}
          <div className="col-md-6 text-center text-md-start">
            <h1 className="display-4 fw-bold">
              Hi, I'm <span className="accent-text">Surya</span>
            </h1>

            <p className="hero-subtitle mb-2">
              Informatics Student 24&apos; |{" "}
              <span className="flip-container">
                <span key={index} className="flip-word">
                  {words[index]}
                </span>
              </span>
            </p>

            <p className="text-white-50 mb-0">
              Membangun solusi web yang rapi, efisien, dan mudah dikembangkan.
            </p>
            <p className="text-white-50">
              Fokus pada kualitas kode dan pengalaman pengguna.
            </p>

            <a
              href="#projects"
              className="btn btn-outline-light mt-3"
            >
              View My Projects
            </a>
          </div>

          {/* PHOTO */}
          <div className="col-md-6 d-flex justify-content-center">
            <div className="profile-wrapper">
              <div className="profile-card">
                <img
                  src={profileImg}
                  alt="Surya Nanda"
                  className="profile-image"
                />
              </div>

              {/* FLOATING BOXES */}
              <div className="floating-box box-1">Web Developer</div>
              <div className="floating-box box-2">Frontend Developer</div>
              <div className="floating-box box-3">Backend Developer</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
