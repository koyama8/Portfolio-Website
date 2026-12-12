import { useLanguage } from "../hooks/useLanguage";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight, Braces, RotateCcw } from "lucide-react";
import { FaMasksTheater } from "react-icons/fa6";
import {
  SiCypress, SiDocker, SiFigma, SiGithubactions, SiJavascript,
  SiPostman, SiRobotframework, SiSelenium, SiTypescript,
} from "react-icons/si";
import "./Landing.css";

const technologies = [
  { name: "Cypress", Icon: SiCypress },
  { name: "Playwright", Icon: FaMasksTheater },
  { name: "Selenium", Icon: SiSelenium },
  { name: "Robot Framework", Icon: SiRobotframework },
  { name: "REST Assured", Icon: Braces },
  { name: "Postman", Icon: SiPostman },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Docker", Icon: SiDocker },
  { name: "GitHub Actions", Icon: SiGithubactions },
  { name: "Figma", Icon: SiFigma },
];

function Terminal({ en }: { en: boolean }) {
  const lines = [
    "whoami",
    "Matheus Koyama · QA Automation Engineer",
    "cat stack.txt",
    "Cypress · Playwright · Selenium · Robot Framework · REST Assured",
    en ? "ls projects/" : "ls projetos/",
    "Web & API Quality Lab · API QA Lab · Automation Hub",
  ];
  const reducedMotion = useReducedMotion();
  const [line, setLine] = useState(() => reducedMotion ? lines.length : 0);
  const [column, setColumn] = useState(0);
  const current = lines[line];
  const complete = line === lines.length;

  useEffect(() => {
    if (complete) return;
    const end = column === current.length;
    const delay = line % 2 === 0 ? 50 : 28;
    const timer = window.setTimeout(() => {
      if (end) {
        setLine(line + 1);
        setColumn(0);
      } else {
        setColumn(column + 1);
      }
    }, end ? 240 : delay);
    return () => window.clearTimeout(timer);
  }, [line, column, current, complete]);

  return (
    <div className="qa-terminal" aria-label={en ? "Introduction terminal" : "Terminal de apresentação"}>
      <div className="qa-terminal-bar">
        <span className="qa-lights" aria-hidden="true"><i /><i /><i /></span>
        <span>koyama@qa ~ %</span>
        <button type="button" onClick={() => {
          setColumn(0);
          setLine(complete ? 0 : lines.length);
        }}>
          {complete ? (en ? "Replay" : "Repetir") : (en ? "Skip" : "Pular")}
          {complete && <RotateCcw size={14} aria-hidden="true" />}
        </button>
      </div>
      <div className="qa-console">
        {lines.map((text, index) => {
          const command = index % 2 === 0;
          const Row = command ? "b" : "p";
          const length = index === line ? column : index < line ? text.length : 0;
          return (
            <Row key={index} aria-label={text}>
              {command && <em hidden={index > line}>$ </em>}
              {text.slice(0, length)}
              {index === line && <span className="qa-cursor" aria-hidden="true" />}
              <span className="qa-pending" aria-hidden="true">{text.slice(length)}</span>
            </Row>
          );
        })}
        <span className={complete ? "qa-prompt" : "qa-prompt qa-pending"} aria-hidden="true">$ ▋</span>
      </div>
    </div>
  );
}

export function Home() {
  const en = useLanguage() === "en";
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const list = track?.firstElementChild;
    if (!track || !list) return;

    // Keep the reading speed constant as the list and viewport change width.
    const pixelsPerSecond = 40;
    const observer = new ResizeObserver(([entry]) => {
      track.style.setProperty("--scroll-duration", `${entry.contentRect.width / pixelsPerSecond}s`);
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="home" className="qa-landing" aria-labelledby="home-title">
      <div className="qa-hero">
        <h1 id="home-title">{en ? "Quality that" : "Qualidade que"}<br />{en ? "drives better products." : "impulsiona produtos."}</h1>
        <p className="qa-lead">{en ? "I’m Matheus Koyama. I automate web and API tests and integrate test evidence into delivery pipelines." : "Sou Matheus Koyama. Automatizo testes de aplicações Web e APIs e integro as evidências aos pipelines de entrega."}</p>
        <Terminal key={en ? "en" : "pt"} en={en} />
        <div className="qa-actions"><a href="#portfolio">{en ? "View my projects" : "Ver meus projetos"}<ArrowUpRight size={16} /></a><a href="#contact">{en ? "Get in touch" : "Vamos conversar"}</a></div>
      </div>
      <div className="qa-tools">
        <h2>{en ? "Technologies I use" : "Tecnologias que utilizo"}</h2>
        <div className="qa-tools-track" ref={trackRef}>
          {[0, 1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1}>
              {technologies.map(({ name, Icon }) => (
                <li key={name}><Icon aria-hidden="true" />{name}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
