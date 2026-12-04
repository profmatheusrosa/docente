import "./ProfessorCourseHome.css";

const disciplines = [
  "Banco de Dados",
  "Engenharia de Software",
  "Programação Orientada a Objetos com Java",
  "Gestão de TI",
];

const experiences = [
  { period: "2019 — atual", title: "Professor de Tecnologia da Informação", place: "Escola Técnica de Brasília" },
  { period: "2016 — 2026", title: "Analista de TI", place: "Universidade de Brasília" },
  { period: "2013 — 2014", title: "Programador", place: "Lakes Environmental · Waterloo, Canadá" },
  { period: "2026 — atual", title: "Técnico Bancário — TI", place: "CAIXA" },
];

const sectionLinks = [
  ["sobre", "Apresentação"],
  ["ensino", "Disciplinas"],
  ["materiais", "Materiais"],
  ["trajetoria", "Experiência"],
  ["formacao", "Formação"],
  ["contato", "Contato"],
];

export default function ProfessorCourseHome() {
  return (
    <div className="course-profile" id="topo">
      <header className="course-header">
        <div className="course-header-inner">
          <a href="#topo" className="course-brand">Matheus Rosa <span>Perfil docente</span></a>
          <nav aria-label="Navegação principal">
            <a href="#sobre">Perfil</a>
            <a href="#ensino">Disciplinas</a>
            <a href="#materiais">Materiais</a>
            <a href="#trajetoria">Experiência</a>
          </nav>
        </div>
      </header>

      <div className="course-shell">
        <aside className="course-sidebar" aria-label="Navegação do perfil">
          <p className="course-side-title">Perfil docente</p>
          {sectionLinks.map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}
        </aside>

        <main className="course-content" id="conteudo">
          <header className="course-page-title">
            <p>COMPUTAÇÃO · TECNOLOGIA DA INFORMAÇÃO</p>
            <h1>Matheus Rosa</h1>
            <div>Professor de Tecnologia da Informação · Escola Técnica de Brasília</div>
          </header>

          <section id="sobre">
            <h2>Apresentação</h2>
            <p>Sou professor de Tecnologia da Informação na Escola Técnica de Brasília, onde atuo desde 2019. Minha prática docente articula fundamentos de computação e atividades aplicadas.</p>
            <p>Minha trajetória reúne formação em Computação pela Universidade de Brasília, experiência profissional em tecnologia e participação em atividades acadêmicas e de inclusão digital. Atualmente, curso mestrado em Ciência de Dados na UnB.</p>
          </section>

          <section id="ensino">
            <h2>Disciplinas ministradas</h2>
            <p>Disciplinas ministradas na Escola Técnica de Brasília:</p>
            <ul className="course-discipline-list">{disciplines.map((discipline) => <li key={discipline}>{discipline}</li>)}</ul>
            <p className="course-note"><strong>Abordagem:</strong> integração entre fundamentos teóricos e atividades práticas.</p>
          </section>

          <section id="materiais">
            <h2>Materiais de ensino</h2>
            <p>Esta seção está reservada para materiais relacionados às disciplinas, como ementas, roteiros de atividades, exercícios e projetos.</p>
            <p className="course-note"><strong>Em preparação:</strong> os arquivos serão incluídos quando estiverem disponíveis para compartilhamento.</p>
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
        </main>

        <aside className="course-outline" aria-label="Nesta página">
          <p>Nesta página</p>
          {sectionLinks.map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}
        </aside>
      </div>

      <footer className="course-footer"><div><span>Matheus Rosa · Perfil docente</span><a href="#topo">Voltar ao início ↑</a></div></footer>
    </div>
  );
}
