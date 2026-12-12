import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolio";
import { english } from "../data/english";
import { useLanguage } from "../hooks/useLanguage";
import "./Portfolio.css";

export function Portfolio() {
  const en = useLanguage() === "en";
  const available = projects.filter(project => !project.isPlaceholder);

  return (
    <section id="portfolio" className="work-gallery" aria-labelledby="work-title">
      <h2 id="work-title">{en ? "Featured projects" : "Projetos em destaque"}</h2>
      <div id="work-cards" className="work-grid">
        {available.map(project => {
          const design = project.tags.includes("Figma");
          return (
            <article key={project.title} className="work-card" data-project={project.title}>
              <div className="work-cover">
                {project.image && <img src={project.image} alt="" loading="lazy" decoding="async" />}
                {project.href && (
                  <span className="work-action" aria-hidden="true">
                    {en ? "View project" : "Ver projeto"}
                    <ArrowUpRight size={15} />
                  </span>
                )}
              </div>
              <div className="work-details">
                <h3>{project.href ? (
                  <a href={project.href} target="_blank" rel="noopener noreferrer"
                    aria-label={`${en ? "View project" : "Ver projeto"} ${project.title}`}>
                    {project.title}
                  </a>
                ) : project.title}</h3>
                <p className="work-field">{design ? "UX/UI Design" : en ? "Test automation" : "Automação de testes"}</p>
                <ul aria-label={en ? "Technologies" : "Tecnologias"}>
                  {project.tags.map(tag => <li key={tag}>{en ? ({ "Segurança": "Security", "Bem-estar": "Wellness" }[tag] ?? tag) : tag}</li>)}
                </ul>
                <p>{en ? english[project.description] ?? project.description : project.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
