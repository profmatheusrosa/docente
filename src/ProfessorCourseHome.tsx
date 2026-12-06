import { useEffect, useState, type MouseEvent } from "react";
import "./ProfessorCourseHome.css";

type View = "perfil" | "disciplinas";
type MenuItem = readonly [id: string, title: string];

const disciplines = [
  "Banco de Dados",
  "Engenharia de Software",
  "Programação Orientada a Objetos com Java",
  "Gestão de TI",
];

const ltp1Topics = [
  { title: "Fundamentos e ambiente Java", detail: "JDK, JRE, JVM, IDE e primeiro programa." },
  { title: "Elementos da linguagem", detail: "Comentários, variáveis, tipos primitivos, String, operadores, entrada e saída." },
  { title: "Estruturas de controle", detail: "Decisões, laços de repetição e controle do fluxo com break e continue." },
  { title: "Programação orientada a objetos", detail: "Classes, objetos, atributos, métodos, membros estáticos, construtores, encapsulamento, herança e polimorfismo." },
  { title: "Estruturas de dados e abstrações", detail: "Vetores, coleções (List, Set, Map), StringBuilder/StringBuffer, classes abstratas e interfaces." },
];

const ltp1Resources = [
  { title: "Slides das aulas", detail: "Apresentações da disciplina", href: "https://docs.google.com/presentation/d/1kn5jDIV1z3z1ijyKAqjVhIdoWdUSwZreqJeT2o863DM/edit?usp=sharing" },
  { title: "Material teórico", detail: "Módulo 1 — Fundamentos da Programação com Java", href: "https://github.com/profmatheusrosa/ETB-LTP1/blob/main/teoria/modulo1/modulo1.md" },
  { title: "Exercícios", detail: "12 listas, da entrada e saída a interfaces", href: "https://github.com/profmatheusrosa/ETB-LTP1/tree/main/exercicios" },
  { title: "Projetos práticos", detail: "Propostas A1, A2 e A3 com complexidade progressiva", href: "https://github.com/profmatheusrosa/ETB-LTP1/tree/main/projetos" },
  { title: "Repositório da disciplina", detail: "Orientações e conteúdos publicados no GitHub", href: "https://github.com/profmatheusrosa/ETB-LTP1" },
];

const experiences = [
  { period: "2019 — atual", title: "Professor de Tecnologia da Informação", place: "Escola Técnica de Brasília" },
  { period: "2016 — 2026", title: "Analista de TI", place: "Universidade de Brasília" },
  { period: "2013 — 2014", title: "Programador", place: "Lakes Environmental · Waterloo, Canadá" },
  { period: "2026 — atual", title: "Técnico Bancário — TI", place: "CAIXA" },
];

const menuGroups: { label: string; view: View; items: MenuItem[] }[] = [
  {
    label: "Perfil",
    view: "perfil",
    items: [
      ["sobre", "Apresentação"],
      ["trajetoria", "Experiência profissional"],
      ["formacao", "Formação acadêmica"],
      ["contato", "Contato e perfis"],
    ],
  },
  {
    label: "Disciplinas",
    view: "disciplinas",
    items: [
      ["disciplinas", "Visão geral"],
      ["ensino", "Disciplinas ministradas"],
      ["materiais", "Materiais de ensino"],
    ],
  },
];

function viewForHash(hash: string): View {
  return ["disciplinas", "ensino", "materiais"].includes(hash.replace(/^#/, ""))
    ? "disciplinas"
    : "perfil";
}

export default function ProfessorCourseHome() {
  const [activeView, setActiveView] = useState<View>(() => viewForHash(window.location.hash));
  const [isNavigationOpen, setIsNavigationOpen] = useState(false);
  const visibleGroup = menuGroups.find(({ view }) => view === activeView)!;

  useEffect(() => {
    const scrollToHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id) document.getElementById(id)?.scrollIntoView({ block: "start" });
    };
    const syncViewWithHash = () => {
      setActiveView(viewForHash(window.location.hash));
      window.setTimeout(() => window.requestAnimationFrame(scrollToHash), 0);
    };
    window.addEventListener("hashchange", syncViewWithHash);
    window.addEventListener("popstate", syncViewWithHash);
    window.setTimeout(scrollToHash, 0);
    return () => {
      window.removeEventListener("hashchange", syncViewWithHash);
      window.removeEventListener("popstate", syncViewWithHash);
    };
  }, []);

  const navigateTo = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const nextView = viewForHash(`#${id}`);
    setActiveView(nextView);
    setIsNavigationOpen(false);
    window.history.pushState(null, "", `#${id}`);
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  };

  const currentPageItems = visibleGroup.items;

  return (
    <div className="course-profile" id="topo">
      <header className="course-header">
        <div className="course-header-inner">
          <button
            className="course-menu-toggle"
            type="button"
            aria-controls="course-sidebar"
            aria-expanded={isNavigationOpen}
            aria-label={isNavigationOpen ? "Fechar navegação lateral" : "Abrir navegação lateral"}
            onClick={() => setIsNavigationOpen((open) => !open)}
          >
            <span className="course-menu-icon" aria-hidden="true"><i /><i /><i /></span>
            <span>{isNavigationOpen ? "Fechar" : "Menu"}</span>
          </button>
          <a href="#perfil" className="course-brand" onClick={navigateTo("perfil")}>
            <img src={`${import.meta.env.BASE_URL}matheus-rosa-logo.jpg`} alt="" />
            <span className="course-brand-name">Matheus Rosa</span>
            <span className="course-brand-subtitle">Perfil docente</span>
          </a>
          <details className="course-header-toc">
            <summary>On this page</summary>
            <nav className="course-header-toc-panel" aria-label="On this page">
              <div className="course-header-toc-group">
                <p>{visibleGroup.label}</p>
                {currentPageItems.map(([id, title]) => <a href={`#${id}`} onClick={navigateTo(id)} key={id}>{title}</a>)}
              </div>
            </nav>
          </details>
        </div>
      </header>

      <div className="course-shell">
        <aside
          className={`course-sidebar${isNavigationOpen ? " is-open" : ""}`}
          id="course-sidebar"
          aria-label="Navegação principal"
        >
          <p className="course-side-title">Navegação</p>
          {menuGroups.map(({ label, view, items }) => (
            <details className={`course-sidebar-group${activeView === view ? " is-active" : ""}`} key={label} open>
              <summary>{label}</summary>
              <nav className="course-sidebar-items" aria-label={label}>
                {items.map(([id, title]) => (
                  <a
                    href={`#${id}`}
                    key={id}
                    aria-current={window.location.hash === `#${id}` ? "page" : undefined}
                    onClick={navigateTo(id)}
                  >
                    {title}
                  </a>
                ))}
              </nav>
            </details>
          ))}
        </aside>
        {isNavigationOpen && (
          <button
            className="course-sidebar-backdrop"
            type="button"
            aria-label="Fechar navegação lateral"
            onClick={() => setIsNavigationOpen(false)}
          />
        )}

        <main className="course-content" id="conteudo">
          {activeView === "perfil" ? (
            <>
              <header className="course-page-title" id="perfil">
                <p>COMPUTAÇÃO · TECNOLOGIA DA INFORMAÇÃO</p>
                <h1>Matheus Rosa</h1>
                <div>Professor de Tecnologia da Informação · Escola Técnica de Brasília</div>
              </header>

              <section id="sobre">
                <h2>Apresentação</h2>
                <p>Sou professor de Tecnologia da Informação na Escola Técnica de Brasília, onde atuo desde 2019. Minha prática docente articula fundamentos de computação e atividades aplicadas.</p>
                <p>Minha trajetória reúne formação em Computação pela Universidade de Brasília, experiência profissional em tecnologia e participação em atividades acadêmicas e de inclusão digital. Atualmente, curso mestrado em Ciência de Dados na UnB.</p>
              </section>

              <section id="trajetoria">
                <h2>Experiência profissional</h2>
                <dl className="course-experience-list">
                  {experiences.map((item) => <div key={`${item.period}-${item.title}`}><dt>{item.period}</dt><dd><strong>{item.title}</strong><span>{item.place}</span></dd></div>)}
                </dl>
              </section>

              <section id="formacao">
                <h2>Formação acadêmica</h2>
                <dl className="course-education-list">
                  <div><dt>Em andamento</dt><dd><strong>Mestrado em Ciência de Dados</strong><span>Universidade de Brasília</span></dd></div>
                  <div><dt>2016 — 2017</dt><dd><strong>Especialização em Gestão e Desenvolvimento de Sistemas de Informação</strong><span>Faculdade JK</span></dd></div>
                  <div><dt>2012 — 2013</dt><dd><strong>Graduação sanduíche</strong><span>University of Waterloo · Canadá</span></dd></div>
                  <div><dt>2009 — 2015</dt><dd><strong>Graduação em Computação</strong><span>Universidade de Brasília</span></dd></div>
                </dl>
              </section>

              <section id="contato">
                <h2>Contato e perfis</h2>
                <p>Brasília, Distrito Federal</p>
                <ul className="course-contact-list">
                  <li><a href="https://linkedin.com/in/matheusrosabsb" target="_blank" rel="noreferrer">LinkedIn</a></li>
                  <li><a href="https://github.com/profmatheusrosa" target="_blank" rel="noreferrer">GitHub</a></li>
                </ul>
              </section>
            </>
          ) : (
            <>
              <header className="course-page-title" id="disciplinas">
                <p>ENSINO · ESCOLA TÉCNICA DE BRASÍLIA</p>
                <h1>Disciplinas e materiais</h1>
                <div>Conteúdos, práticas e recursos de ensino</div>
              </header>

              <section id="ensino">
                <h2>Disciplinas ministradas</h2>
                <article className="course-featured-class">
                  <p className="course-class-kicker">ESCOLA TÉCNICA DE BRASÍLIA · LTP1</p>
                  <h3>Linguagens e Técnicas de Programação 1</h3>
                  <p className="course-class-summary">Introdução à programação com Java, partindo dos fundamentos da linguagem e avançando para práticas de orientação a objetos e desenvolvimento de pequenos projetos.</p>
                  <div className="course-topic-grid">
                    {ltp1Topics.map(({ title, detail }, index) => (
                      <article className="course-topic-card" key={title}>
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        <h4>{title}</h4>
                        <p>{detail}</p>
                      </article>
                    ))}
                  </div>
                  <p className="course-note"><strong>Prática:</strong> o repositório reúne exercícios em sequência — de entrada e saída, condicionais e repetição até classes, métodos, herança, polimorfismo, classes abstratas e interfaces. Os projetos A1–A3 retomam os conceitos em propostas práticas, incluindo orientação a objetos, coleções e exceções personalizadas.</p>
                </article>

                <h3 className="course-other-title">Outras disciplinas</h3>
                <ul className="course-other-disciplines">{disciplines.map((discipline) => <li key={discipline}>{discipline}</li>)}</ul>
              </section>

              <section id="materiais">
                <h2>Materiais de ensino</h2>
                <p>Os links abaixo apontam para os materiais públicos de LTP1. A organização desta página resume os conteúdos do repositório ETB-LTP1; consulte os próprios arquivos para instruções e versões integrais.</p>
                <div className="course-resource-grid">
                  {ltp1Resources.map(({ title, detail, href }) => (
                    <a className="course-resource-card" href={href} key={title} target="_blank" rel="noreferrer">
                      <span className="course-resource-arrow" aria-hidden="true">↗</span>
                      <strong>{title}</strong>
                      <span>{detail}</span>
                    </a>
                  ))}
                </div>
              </section>
            </>
          )}
        </main>

        <aside className="course-outline" aria-label="On this page">
          <p className="course-outline-title">On this page</p>
          <div className="course-outline-group">
            <p>{visibleGroup.label}</p>
            {currentPageItems.map(([id, title]) => <a href={`#${id}`} onClick={navigateTo(id)} key={id}>{title}</a>)}
          </div>
        </aside>
      </div>

      <footer className="course-footer"><div><span>Matheus Rosa · {visibleGroup.label}</span><a href="#perfil" onClick={navigateTo("perfil")}>Voltar ao perfil ↑</a></div></footer>
    </div>
  );
}
