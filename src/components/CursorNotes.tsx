import { useEffect, useRef } from "react";
import { useLanguage } from "../hooks/useLanguage";
import "./CursorNotes.css";

const notes: Record<string, { pt: string; en: string }[]> = {
  "home": [
    { pt: "Automatizo testes de sites e APIs.", en: "I automate web and API tests." },
    { pt: "O terminal apresenta minhas ferramentas.", en: "The terminal shows the tools I use." },
    { pt: "Repetir reinicia a apresentação.", en: "Replay restarts the introduction." },
  ],
  "about": [
    { pt: "Combino testes manuais e automatizados.", en: "I combine manual and automated testing." },
    { pt: "Uso minha experiência em UX para avaliar a usabilidade.", en: "I draw on my UX background to assess usability." },
  ],
  "services": [
    { pt: "Nos testes Web, valido jornadas em vários navegadores.", en: "I test web journeys across browsers." },
    { pt: "Nas APIs, verifico contratos e autenticação.", en: "I check API contracts and authentication." },
    { pt: "No celular, testo fluxos em Android e iOS.", en: "I test mobile flows on Android and iOS." },
    { pt: "Integro os testes ao processo de entrega.", en: "I integrate tests into delivery pipelines." },
  ],
  "portfolio": [
    { pt: "Os quatro primeiros projetos são de automação.", en: "The first four projects cover test automation." },
    { pt: "Mordida Express e Gooday mostram meu trabalho em UX.", en: "Mordida Express and Gooday showcase my UX work." },
  ],
  "Automation": [
    { pt: "Automation usa Selenium com Java.", en: "Automation uses Selenium with Java." },
    { pt: "Os testes simulam ações no site The Internet.", en: "The tests simulate user actions on The Internet." },
  ],
  "API QA Lab": [
    { pt: "API QA Lab testa APIs com REST Assured.", en: "API QA Lab tests APIs with REST Assured." },
    { pt: "O Cypress Cloud reúne os resultados dos testes Web.", en: "Cypress Cloud collects the web test results." },
  ],
  "Web & API Quality Lab": [
    { pt: "O Playwright testa jornadas completas no navegador.", en: "Playwright tests full user journeys in the browser." },
    { pt: "Os testes cruzam ações na tela com a API e o banco de dados.", en: "Tests link browser actions to the API and database." },
    { pt: "O laboratório usa Docker e gera relatórios na nuvem.", en: "The lab uses Docker and generates cloud reports." },
  ],
  "Automation Hub": [
    { pt: "Automation Hub reúne testes Web e de API.", en: "Automation Hub combines web and API tests." },
    { pt: "O k6 mede como a aplicação responde sob carga.", en: "k6 measures how the app responds under load." },
  ],
  "Mordida Express": [
    { pt: "Mordida Express é um protótipo de app de lanches.", en: "Mordida Express is a food ordering app prototype." },
    { pt: "Criei mais de 60 modelos de tela para o aplicativo.", en: "I designed over 60 screen templates for the app." },
  ],
  "Gooday": [
    { pt: "Gooday reúne alimentação e atividade física.", en: "Gooday brings nutrition and exercise together." },
    { pt: "O protótipo no Figma mostra as telas de saúde e eventos.", en: "The Figma prototype shows health and event screens." },
  ],
  "blog": [
    { pt: "O guia CTFL explica como escolher técnicas de teste.", en: "The CTFL guide explains how to choose test techniques." },
    { pt: "O artigo de Playwright mostra como isolar testes E2E.", en: "The Playwright article covers E2E test isolation." },
    { pt: "Use os filtros para encontrar artigos por tema.", en: "Use the filters to find articles by topic." },
  ],
  "contact": [
    { pt: "Fale comigo pelo LinkedIn sobre oportunidades em QA.", en: "Contact me on LinkedIn about QA opportunities." },
    { pt: "No GitHub, você pode explorar o código dos projetos.", en: "Explore the project source code on GitHub." },
  ],
};

const controls = "a, button, input, select, textarea, [role=button], .qa-topbar, .qa-terminal, .work-card, .service-card, .blog-article-card";

function projectAt(gallery: Element, x: number, y: number) {
  let closest = "portfolio";
  let distance = Infinity;
  for (const card of gallery.querySelectorAll<HTMLElement>("[data-project]")) {
    const bounds = card.getBoundingClientRect();
    const vertical = Math.max(bounds.top - y, y - bounds.bottom, 0);
    if (vertical > 64) continue;
    const horizontal = Math.max(bounds.left - x, x - bounds.right, 0);
    const gap = Math.hypot(horizontal, vertical);
    if (gap < distance && card.dataset.project && notes[card.dataset.project]) {
      closest = card.dataset.project;
      distance = gap;
    }
  }
  return closest;
}

export function CursorNotes() {
  const language = useLanguage();
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const layer = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const overlay = layer.current!;
    const text = label.current!;
    const enabled = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const next = new Map<string, number>();
    let section = "";
    let typing = 0;
    let rotation = 0;
    let frame = 0;

    function hide() {
      window.clearTimeout(typing);
      window.clearInterval(rotation);
      section = "";
      overlay.hidden = true;
      text.textContent = "";
    }

    function write() {
      window.clearTimeout(typing);
      const options = notes[section];
      const index = next.get(section) ?? 0;
      next.set(section, (index + 1) % options.length);
      const words = options[index][language].split(" ");
      const visible = text.textContent?.split(" ") ?? [];
      function step() {
        if (visible.length > 1) {
          visible.pop();
          text.textContent = visible.join(" ");
          typing = window.setTimeout(step, 75);
          return;
        }
        text.textContent = "//";
        function addWord() {
          text.append(" " + words.shift());
          if (words.length) typing = window.setTimeout(addWord, 90);
        }
        typing = window.setTimeout(addWord, 85);
      }
      step();
    }

    function update() {
      frame = 0;
      if (!pointer.current) return;
      const { x, y } = pointer.current;
      const target = document.elementFromPoint(x, y);
      const area = target?.closest("main > section, footer.footer");
      if (!area || target?.closest(controls)) {
        if (section) hide();
        return;
      }
      const id = area.id === "portfolio" ? projectAt(area, x, y) : area.id || "contact";
      if (!notes[id]) return hide();
      overlay.style.setProperty("--mouse-x", x + "px");
      overlay.style.setProperty("--mouse-y", y + "px");
      if (section === id) return;
      section = id;
      text.textContent = "";
      overlay.hidden = false;
      write();
      window.clearInterval(rotation);
      rotation = window.setInterval(write, 8000);
    }

    function schedule() {
      if (pointer.current && !frame) frame = requestAnimationFrame(update);
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !enabled.matches) return;
      pointer.current = { x: event.clientX, y: event.clientY };
      schedule();
    }

    function stop() {
      pointer.current = null;
      cancelAnimationFrame(frame);
      frame = 0;
      hide();
    }

    schedule();
    document.addEventListener("pointermove", move);
    document.addEventListener("mouseleave", stop);
    document.addEventListener("visibilitychange", stop);
    window.addEventListener("blur", stop);
    window.addEventListener("scroll", schedule);
    window.addEventListener("resize", stop);
    enabled.addEventListener("change", stop);
    return () => {
      cancelAnimationFrame(frame);
      hide();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("mouseleave", stop);
      document.removeEventListener("visibilitychange", stop);
      window.removeEventListener("blur", stop);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", stop);
      enabled.removeEventListener("change", stop);
    };
  }, [language]);

  return (
    <div className="cursor-notes" ref={layer} aria-hidden="true" hidden>
      <span ref={label} />
    </div>
  );
}
