import { useEffect, useState } from "react";
import "./Sidebar.css";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Sidebar() {
  const [showSidebar, setShowSidebar] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function onScroll() {
      const scrollY = window.pageYOffset;
      let current = activeId;
      sections.forEach((section) => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 50;
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          current = section.id;
        }
      });
      setActiveId((prev) => (prev === current ? prev : current));
    }

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className="nav-toggle" onClick={() => setShowSidebar(true)}>
        <i className="uil uil-bars"></i>
      </div>

      <aside className={`sidebar${showSidebar ? " show-sidebar" : ""}`}>
        <nav className="nav">
          <div className="nav-logo">
            <a href="#home" className="nav-logo-text">
              B
            </a>
          </div>

          <div className="nav-menu">
            <div className="menu">
              <ul className="nav-list">
                {NAV_LINKS.map((link) => (
                  <li className="nav-item" key={link.href}>
                    <a
                      href={link.href}
                      className={`nav-link${
                        activeId === link.href.slice(1) ? " active-link" : ""
                      }`}
                      onClick={() => setShowSidebar(false)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="btn-share">
            <i className="uil uil-share-alt social-share"></i>
          </div>

          <div className="nav-close" onClick={() => setShowSidebar(false)}>
            <i className="uil uil-times"></i>
          </div>
        </nav>
      </aside>
    </>
  );
}
