function About() {
  return (
    <section id="about" className="py-5">
      <div className="container">

{/* ABOUT */}
<div className="mb-5 about-text">
  <h2 className="section-title">About Me</h2>
  <p>
    Saya memiliki minat di bidang pengembangan web, khususnya front-end,
    dengan pengalaman membangun antarmuka pengguna menggunakan React
    dan Bootstrap CSS.
  </p>
  <p>
    Saat ini saya sedang memperluas pemahaman di bidang basis data
    serta terus mengembangkan kemampuan software engineering melalui
    pengalaman praktis dan pembelajaran berkelanjutan.
  </p>
</div>

        {/* DROPDOWNS */}
        <details className="glass-dropdown">
          <summary>
            <span>Experience</span>
            <span className="arrow">⌄</span>
          </summary>

          <div className="dropdown-content">
            <h5>Anggota Keamanan</h5>
            <p className="meta">ISFEST UMN • 2024 – 2025</p>
            <p>
              Bertanggung jawab menjaga ketertiban dan keamanan selama rangkaian
                  acara ISFEST, serta bekerja sama dengan tim untuk memastikan
                  kegiatan berjalan dengan lancar dan aman.
                  Berperan aktif dalam menjaga keamanan dan kelancaran acara ISFEST
                  serta berkoordinasi dengan tim untuk mengantisipasi kendala di lapangan.
            </p>
          </div>
        </details>

        <details className="glass-dropdown">
          <summary>
            <span>Education</span>
            <span className="arrow">⌄</span>
          </summary>

          <div className="dropdown-content">
            <h5>Sarjana Informatika</h5>
            <p className="meta">Universitas Multimedia Nusantara • 2024 – 2028</p>
            <p>
              Fokus pada pengembangan web, basis data, dan fondasi
              software engineering.
            </p>
          </div>
        </details>

        <details className="glass-dropdown">
          <summary>
            <span>Courses & Training</span>
            <span className="arrow">⌄</span>
          </summary>

          <div className="dropdown-content">
            <h5>RevoU – Fundamental Course: Software Engineering</h5>
            <p className="meta">2022</p>
            <p>
              Mempelajari dasar software engineering dan pengembangan web
              melalui proyek aplikasi.
            </p>
          </div>
        </details>

      </div>
    </section>
  );
}

export default About;