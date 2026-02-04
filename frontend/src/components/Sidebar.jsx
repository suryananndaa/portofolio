import { useEffect, useState } from "react";

// import icon dari assets
import homeIcon from "../assets/homepage.png";
import aboutIcon from "../assets/about.png";
import projectsIcon from "../assets/project.png";
import contactIcon from "../assets/contact.png";

const sections = [
  { id: "home", icon: homeIcon, label: "Home" },
  { id: "about", icon: aboutIcon, label: "About" },
  { id: "projects", icon: projectsIcon, label: "Projects" },
  { id: "contact", icon: contactIcon, label: "Contact" },
];

function Sidebar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      sections.forEach((section) => {
        const el = document.getElementById(section.id);
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const middle = window.innerHeight / 2;

        if (rect.top <= middle && rect.bottom >= middle) {
          setActive(section.id);
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    onScroll(); // trigger pertama kali
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="side-rail">
      {sections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className={`rail-item ${active === s.id ? "active" : ""}`}
        >
          <span className="icon">
            <img src={s.icon} alt={s.label} />
          </span>
          <span className="tooltip">{s.label}</span>
        </a>
      ))}
    </div>
  );
}

export default Sidebar;
