import { useLanguage } from "../hooks/useLanguage";
import { ArrowUpRight } from "lucide-react";
import portrait from "../../imagens/matheus-sobre.jpeg";
import "./About.css";

export function About() {
  const en = useLanguage() === "en";
  return (
    <section className="profile-summary" id="about" aria-labelledby="about-title">
      <h2 id="about-title">{en ? "About me" : "Sobre mim"}</h2>
      <div className="profile-summary__layout">
        <div className="profile-summary__text">
          <p className="profile-summary__intro">{en ? "I work in manual QA and test automation, focusing on digital products, web and API testing, and user experience." : "Sou profissional de QA Manual e Automação, com foco em qualidade de produtos digitais, automação de testes Web e APIs e melhoria contínua da experiência do usuário."}</p>
          <p>{en ? "I build tests with Selenium, Cypress, Playwright, REST Assured, Java, JavaScript and TypeScript, linking business requirements and test evidence to CI/CD pipelines." : "Estruturo validações com Selenium, Cypress, Playwright, REST Assured, Java, JavaScript e TypeScript, conectando critérios de negócio, evidências técnicas e pipelines CI/CD para entregar software com mais segurança."}</p>
          <p>{en ? "My background in UX design, Figma and Adobe XD helps me evaluate usability, accessibility and responsive interfaces." : "Minha experiência em UX Design, Figma e Adobe XD apoia validações de usabilidade, acessibilidade e interfaces responsivas."}</p>
          <a href="#contact">{en ? "Get in touch" : "Vamos conversar"} <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <img className="profile-summary__portrait" src={portrait} alt="Matheus Koyama"
          width="200" height="200" loading="lazy" />
      </div>
    </section>
  );
}
