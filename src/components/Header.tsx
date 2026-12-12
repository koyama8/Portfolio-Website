import { Globe, Menu, X } from "lucide-react";
import { changeLanguage, useLanguage } from "../hooks/useLanguage";
import { useEffect, useState } from "react";
import { navItems, socialLinks } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navItems);
  const language = useLanguage();
  const en = language === "en";
  const [scrolled, setScrolled] = useState(() => window.scrollY > 50);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("qa-nav-toggle")?.focus();
      }
    };
    if (open) window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="qa-topbar" lang={language} data-scrolled={scrolled}><div className="qa-topbar-inner">
      <a className="qa-brand" href="#home" onClick={() => setOpen(false)}>Matheus Koyama ↗</a>
      <nav id="qa-navigation" aria-label={en ? "Main navigation" : "Navegação principal"} data-open={open}>
        {navItems.map((item, index) => <a key={item.href} href={item.href} aria-current={item.href === "#" + active ? "location" : undefined} onClick={() => setOpen(false)}>{en ? ["Home", "About", "Services", "Projects", "Blog", "Contact"][index] : item.label}</a>)}
      </nav>
      <div className="qa-social">{socialLinks.map(({ href, label, Icon }) => <a key={href} href={href} aria-label={label} target="_blank" rel="noopener noreferrer"><Icon /></a>)}
        <label className="qa-language"><Globe aria-hidden="true" /><select aria-label={en ? "Language" : "Idioma"} value={language} onChange={event => changeLanguage(event.target.value === "en" ? "en" : "pt")}>
          <option value="pt" lang="pt">PT</option><option value="en" lang="en">EN</option>
        </select></label>
      </div>
      <button id="qa-nav-toggle" type="button" aria-label={en ? (open ? "Close menu" : "Open menu") : (open ? "Fechar menu" : "Abrir menu")} aria-controls="qa-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div></header>
  );
}
