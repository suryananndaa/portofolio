import igLogo from "../assets/ig.png";
import linkedinLogo from "../assets/linkedin.png";

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-box">
        <h2 className="contact-title">CONTACT ME</h2>

        <p className="contact-desc">
          Tertarik untuk kerja sama, diskusi, atau sekadar ngobrol?
          Kamu bisa hubungi saya lewat platform berikut.
        </p>

        <div className="contact-icons">
<a
  href="https://www.instagram.com/suryananndaa?igsh=MWM2dHE0bDk3dnBhdg%3D%3D&utm_source=qr"
  target="_blank"
  rel="noopener noreferrer"
  className="contact-icon ig"
>
  <img src={igLogo} alt="Instagram" />
</a>

<a
  href="https://www.linkedin.com/in/surya-nanda-destiawan-a35a05324"
  target="_blank"
  rel="noopener noreferrer"
  className="contact-icon linkedin"
>
  <img src={linkedinLogo} alt="LinkedIn" />
</a>
        </div>
      </div>
    </section>
  );
}

export default Contact;