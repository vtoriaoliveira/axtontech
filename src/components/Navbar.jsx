import { useState, useEffect } from "react";

const navItems = [
  { label: "Soluções",  href: "#solucoes" },
  { label: "Produtos",  href: "#produtos"  },
  { label: "Sobre",     href: "#sobre"     },
  { label: "Blog",      href: "#blog"      },
];

function scrollTo(href) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function Hamburger({ open, onClick }) {
  return (
    <button className="hamburger" onClick={onClick} aria-label="Menu">
      <span className={`ham-line ${open ? "open-1" : ""}`} />
      <span className={`ham-line ${open ? "open-2" : ""}`} />
      <span className={`ham-line ${open ? "open-3" : ""}`} />
    </button>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive]     = useState("");

  const closeMenu = () => setMenuOpen(false);

  /* scroll spy */
  useEffect(() => {
    const ids = navItems.map(n => n.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActive("#" + e.target.id); });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleClick = (href) => { closeMenu(); scrollTo(href); };

  return (
    <>
      <div className={`overlay${menuOpen ? " active" : ""}`} onClick={closeMenu} />

      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        {navItems.map(({ label, href }) => (
          <a key={href} className={`mobile-link${active === href ? " mobile-link--active" : ""}`}
             onClick={() => handleClick(href)}>
            {label}
          </a>
        ))}
        <button className="mobile-cta" onClick={() => handleClick("#produtos")}>
          🚀 Quero um Orçamento
        </button>
      </div>

      <nav>
        <a className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>
          <span>AXTON</span> TECH
        </a>
        <div className="nav-links">
          {navItems.map(({ label, href }) => (
            <a key={href} onClick={() => scrollTo(href)}
               className={active === href ? "nav-active" : ""}>
              {label}
            </a>
          ))}
        </div>
        <button className="nav-cta" onClick={() => scrollTo("#produtos")}>
          🚀 Quero um Orçamento
        </button>
        <Hamburger open={menuOpen} onClick={() => setMenuOpen(o => !o)} />
      </nav>
    </>
  );
}
