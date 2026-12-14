import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
} from 'react';
import { createRoot } from 'react-dom/client';
import profilePhoto from '../assets/images/mickael-profile.jpg';
import clinicDemoVideo from '../assets/videos/demo-clinica-ceuma.mp4';
import '../assets/styles.css';
import { englishText } from './translations.js';

const appNames = {
  profile: { pt: 'Sobre mim', icon: '👤' },
  projects: { pt: 'Projetos', icon: '📁' },
  experience: { pt: 'Experiência', icon: '🧭' },
  education: { pt: 'Formação', icon: '🎓' },
  contact: { pt: 'Contato', icon: '✉️' },
};

const translatedAttributes = ['aria-label', 'title', 'alt', 'data-label'];

function translatedText(value, language) {
  if (language !== 'en' || typeof value !== 'string') return value;

  const text = value.trim();
  if (!text) return value;

  const leading = value.match(/^\s*/)?.[0] ?? '';
  const trailing = value.match(/\s*$/)?.[0] ?? '';
  return leading + (englishText[text] || text) + trailing;
}

function translatedChildren(children, language) {
  return Children.map(children, (child) => {
    if (typeof child === 'string') return translatedText(child, language);
    if (!isValidElement(child)) return child;

    const props = {};
    for (const attribute of translatedAttributes) {
      if (typeof child.props[attribute] === 'string') {
        props[attribute] = translatedText(child.props[attribute], language);
      }
    }

    if (child.props.children === undefined) {
      return cloneElement(child, props);
    }

    return cloneElement(
      child,
      props,
      translatedChildren(child.props.children, language),
    );
  });
}

function TranslatedContent({ language, children }) {
  return <>{translatedChildren(children, language)}</>;
}

function readSavedLanguage() {
  try {
    return localStorage.getItem('mickael-portfolio-language') === 'en' ? 'en' : 'pt';
  } catch {
    return 'pt';
  }
}

function ProfileContent() {
  return (
    <>
      <h2>Prazer, Mickael.</h2>
      <p className="window-lead">
        Sou estudante de Engenharia de Computação e gosto de transformar ideias em experiências úteis. Trabalho com iniciativa, escuta e colaboração entre áreas.
      </p>
      <div className="content-grid">
        <article className="content-tile">
          <h3>Como eu contribuo</h3>
          <p>
            Tenho experiência em liderança e gestão de equipes, organizando atividades, alinhando pessoas e acompanhando entregas. Valorizo comunicação clara e responsabilidade compartilhada.
          </p>
        </article>
        <article className="content-tile">
          <h3>Visão multidisciplinar</h3>
          <p>
            Tenho flexibilidade para unir conhecimentos de diferentes áreas de estudo e considerar o contexto das pessoas ao desenvolver soluções e projetos.
          </p>
        </article>
        <article className="content-tile">
          <h3>Direção profissional</h3>
          <p>
            Meu foco principal está em tecnologia, desenvolvimento de projetos e colaboração com equipes. Também busco ampliar minha visão de negócios e serviços.
          </p>
        </article>
        <article className="content-tile">
          <h3>Interesse complementar</h3>
          <p>
            Estou em formação para obter liberação para atuar como corretor de imóveis. Essa formação é complementar e não representa minha área profissional principal.
          </p>
        </article>
      </div>
    </>
  );
}

function ProjectsContent() {
  return (
    <>
      <h2>Projetos</h2>
      <p className="window-lead">
        Ideias e produtos em que participei, reunindo tecnologia, organização e colaboração.
      </p>
      <div className="content-grid">
        <article className="content-tile project-tile">
          <div className="project-top">
            <span className="project-icon">✦</span>
            <span className="status-pill">Demonstração</span>
          </div>
          <h3>Clínica-Escola CEUMA</h3>
          <p>
            Site para apresentar a Clínica-Escola e facilitar a consulta de informações por pacientes. O vídeo mostra a navegação e a interface desenvolvida para o projeto.
          </p>
          <div className="video-frame">
            <video
              controls
              playsInline
              preload="metadata"
              aria-label="Vídeo de demonstração do site da Clínica-Escola CEUMA"
            >
              <source src={clinicDemoVideo} type="video/mp4" />
              Seu navegador não suporta reprodução de vídeo.
            </video>
            <div className="video-caption">
              Demonstração do site · Use os controles para assistir ao vídeo.
            </div>
          </div>
          <div className="project-meta">Projeto de site · Clínica-Escola do CEUMA</div>
        </article>
        <article className="content-tile project-tile">
          <div className="project-top">
            <span className="project-icon">◉</span>
            <span className="status-pill">Projeto</span>
          </div>
          <h3>Oráculo</h3>
          <p>
            Plataforma digital de notícias, anteriormente chamada Barsa, com foco em organizar publicações e facilitar o acesso a conteúdo local.
          </p>
          <div className="project-meta">HTML · CSS · JavaScript · PHP · MySQL</div>
        </article>
        <article className="content-tile project-tile">
          <div className="project-top">
            <span className="project-icon">⛴</span>
            <span className="status-pill">Projeto</span>
          </div>
          <h3>Ferry Maranhão</h3>
          <p>
            Aplicativo para apoiar passageiros no acesso a informações sobre rotas, horários e avisos das travessias no Maranhão.
          </p>
          <div className="project-meta">Produto digital · Mobilidade e informação</div>
        </article>
        <article className="content-tile project-tile">
          <div className="project-top">
            <span className="project-icon">◎</span>
            <span className="status-pill">Em desenvolvimento</span>
          </div>
          <h3>SyncSquad</h3>
          <p>
            Projeto de colaboração digital do qual participo como cofundador, em construção com foco em aproximar equipes e organizar atividades.
          </p>
          <div className="project-meta">Produto digital · Cofundador</div>
        </article>
      </div>
    </>
  );
}

function ExperienceContent() {
  return (
    <>
      <h2>Experiência e atuação</h2>
      <p className="window-lead">
        Minha trajetória é construída em projetos, colaboração e responsabilidades assumidas em grupo.
      </p>
      <div className="timeline">
        <article className="timeline-item">
          <div>
            <h3>Liderança e gestão de equipes</h3>
            <small>Experiência em projetos e atividades colaborativas</small>
            <p>
              Organização de tarefas, alinhamento de equipe e acompanhamento de objetivos, buscando manter o trabalho claro e colaborativo.
            </p>
          </div>
        </article>
        <article className="timeline-item">
          <div>
            <h3>Desenvolvimento de projetos digitais</h3>
            <small>Projetos de tecnologia, produto e comunicação</small>
            <p>
              Participação em iniciativas com diferentes propósitos — de plataformas de conteúdo e mobilidade a soluções de colaboração e serviços.
            </p>
          </div>
        </article>
        <article className="timeline-item">
          <div>
            <h3>Articulação entre áreas</h3>
            <small>Abordagem multidisciplinar</small>
            <p>
              Flexibilidade para aprender, conectar conhecimentos de diferentes áreas e colaborar com pessoas com experiências e perspectivas diversas.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}

function EducationContent() {
  return (
    <>
      <h2>Formação</h2>
      <p className="window-lead">
        Formação acadêmica em andamento e aprendizado complementar para ampliar minha atuação.
      </p>
      <div className="timeline">
        <article className="timeline-item">
          <div>
            <h3>Engenharia de Computação</h3>
            <small>Em andamento · início em 2025</small>
            <p>
              Graduação em curso, com formação voltada a fundamentos de computação, engenharia e desenvolvimento de soluções tecnológicas.
            </p>
          </div>
        </article>
        <article className="timeline-item">
          <div>
            <h3>Formação para corretor de imóveis</h3>
            <small>Em andamento</small>
            <p>
              Curso para obter liberação para atuar como corretor de imóveis. Formação complementar, sem intenção de seguir essa área como carreira principal.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}

function ContactContent() {
  return (
    <>
      <h2>Vamos conversar?</h2>
      <p className="window-lead">
        Entre em contato ou acompanhe meu trabalho nos canais abaixo.
      </p>
      <div className="contact-list">
        <a className="contact-link" href="mailto:mickaelfiquene3000@gmail.com">
          <span className="contact-icon">✉️</span>
          <span>
            <strong>E-mail</strong>
            <small>mickaelfiquene3000@gmail.com</small>
          </span>
        </a>
        <a
          className="contact-link"
          href="https://wa.me/5598992290158"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="contact-icon">☏</span>
          <span>
            <strong>WhatsApp</strong>
            <small>+55 (98) 99229-0158</small>
          </span>
        </a>
        <a
          className="contact-link"
          href="https://www.linkedin.com/search/results/people/?keywords=Mickael%20Fiquene"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="contact-icon">in</span>
          <span>
            <strong>LinkedIn · Mickael Fiquene</strong>
            <small>Abrir busca de pessoas no LinkedIn</small>
          </span>
        </a>
        <a
          className="contact-link"
          href="https://github.com/Mickael-50"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="contact-icon">⌘</span>
          <span>
            <strong>GitHub · Mickael-50</strong>
            <small>github.com/Mickael-50</small>
          </span>
        </a>
        <a
          className="contact-link"
          href="https://www.instagram.com/mickaelfiquenne/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="contact-icon">◎</span>
          <span>
            <strong>Instagram · @mickaelfiquenne</strong>
            <small>Abrir perfil no Instagram</small>
          </span>
        </a>
      </div>
    </>
  );
}

const appContent = {
  profile: <ProfileContent />,
  projects: <ProjectsContent />,
  experience: <ExperienceContent />,
  education: <EducationContent />,
  contact: <ContactContent />,
};

function App() {
  const [language, setLanguage] = useState(readSavedLanguage);
  const [activeApp, setActiveApp] = useState(null);
  const [now, setNow] = useState(() => new Date());
  const closeButtonRef = useRef(null);

  useEffect(() => {
    document.documentElement.lang = language === 'en' ? 'en' : 'pt-BR';
    document.title =
      language === 'en' ? 'Mickael OS — Portfolio' : 'Mickael OS — Portfólio';

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content =
        language === 'en'
          ? 'Mickael Fiquene’s portfolio — technology, projects, and experience.'
          : 'Portfólio de Mickael Fiquene — tecnologia, projetos e experiências.';
    }

    try {
      localStorage.setItem('mickael-portfolio-language', language);
    } catch {
      // The portfolio still works if local storage is unavailable.
    }

    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, [language]);

  useEffect(() => {
    if (!activeApp) return undefined;

    closeButtonRef.current?.focus({ preventScroll: true });
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setActiveApp(null);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeApp]);

  const locale = language === 'en' ? 'en-US' : 'pt-BR';
  const timeLabel = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(now);
  const dateLabel = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  }).format(now);

  const openApp = (key) => {
    if (appNames[key]) setActiveApp(key);
  };

  const closeApp = () => setActiveApp(null);

  return (
    <TranslatedContent language={language}>
      <div className="wallpaper">
        <header className="menubar">
          <div className="brand">
            <span className="brand-mark">m</span>
            <strong>Mickael OS</strong>
            <span>Portfólio interativo</span>
          </div>
          <div className="menu-actions">
            <div className="language-switch" role="group" aria-label="Idioma">
              <button
                className="language-option"
                type="button"
                data-language="pt"
                aria-label="Português"
                aria-pressed={language === 'pt'}
                onClick={() => setLanguage('pt')}
              >
                PT
              </button>
              <button
                className="language-option"
                type="button"
                data-language="en"
                aria-label="Inglês"
                aria-pressed={language === 'en'}
                onClick={() => setLanguage('en')}
              >
                EN
              </button>
            </div>
            <a
              className="social-chip"
              href="https://www.linkedin.com/search/results/people/?keywords=Mickael%20Fiquene"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buscar Mickael Fiquene no LinkedIn"
            >
              <span>in</span> LinkedIn
            </a>
            <a
              className="social-chip"
              href="https://github.com/Mickael-50"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>⌘</span> GitHub
            </a>
          </div>
          <div className="menu-right">
            <span><i className="online-dot" />Portfólio profissional</span>
            <span className="workspace-clock">{timeLabel}</span>
          </div>
        </header>

        <div className="desktop">
          <aside className="sidebar" aria-label="Aplicativos do portfólio">
            <div className="side-label">APLICATIVOS</div>
            <div className="mini-profile">
              <img src={profilePhoto} alt="Retrato de Mickael Fiquene" />
              <div>
                <strong>Mickael Fiquene</strong>
                <small>Perfil profissional</small>
              </div>
            </div>
            <nav className="app-list">
              {Object.entries(appNames).map(([key, app]) => (
                <button
                  className="app-button"
                  type="button"
                  key={key}
                  data-app={key}
                  aria-current={activeApp === key ? 'page' : 'false'}
                  onClick={() => openApp(key)}
                >
                  <span className="app-icon">{app.icon}</span>
                  <span className="app-name">{app.pt}</span>
                </button>
              ))}
            </nav>
            <div className="sidebar-divider" />
            <div className="side-status">
              <strong><i className="online-dot" /> Sistema ativo</strong>
              Conheça meus projetos e minha trajetória.
            </div>
          </aside>

          <main className="work-area">
            <div className="workspace-bar">
              <div className="crumb">
                Área de trabalho <span>›</span>{' '}
                <strong>{activeApp ? appNames[activeApp].pt : 'Início'}</strong>
              </div>
              <span className="workspace-clock">{dateLabel}</span>
            </div>

            <section className="home-grid" id="homeScreen" aria-label="Página inicial">
              <article className="hero-card">
                <div className="hero-copy">
                  <span className="eyebrow">Tecnologia com visão multidisciplinar</span>
                  <h1>Olá, eu sou<br /><span>Mickael.</span></h1>
                  <p>
                    Estudante de Engenharia de Computação, com experiência em liderança, gestão de equipes e criação de projetos que conectam diferentes áreas.
                  </p>
                  <div className="button-row">
                    <button
                      className="primary-button"
                      type="button"
                      data-open-app="projects"
                      onClick={() => openApp('projects')}
                    >
                      Explorar projetos <span>↗</span>
                    </button>
                    <button
                      className="quiet-button"
                      type="button"
                      data-open-app="profile"
                      onClick={() => openApp('profile')}
                    >
                      Conhecer minha trajetória
                    </button>
                  </div>
                </div>
                <div className="portrait-wrap">
                  <div className="portrait-halo" />
                  <img src={profilePhoto} alt="Foto de Mickael Fiquene em uma rua arborizada" />
                  <div className="portrait-note">Mickael Fiquene · MA</div>
                </div>
              </article>
              <div className="side-column">
                <article className="panel-card">
                  <div className="section-heading">
                    <h2>Um pouco sobre mim</h2>
                    <span className="tiny-label">PERFIL</span>
                  </div>
                  <p className="about-snippet">
                    Gosto de reunir pessoas, ideias e conhecimentos diferentes para tirar projetos do papel. Minha atuação combina organização, comunicação e curiosidade por tecnologia.
                  </p>
                  <div className="tag-row">
                    <span className="tag">Liderança</span>
                    <span className="tag">Gestão de equipes</span>
                    <span className="tag">Interdisciplinaridade</span>
                  </div>
                </article>
                <article className="panel-card featured-project">
                  <div className="section-heading">
                    <h2>Projeto em destaque</h2>
                    <span className="tiny-label">DEMONSTRAÇÃO</span>
                  </div>
                  <div className="project-mark">✦</div>
                  <h3>Clínica-Escola CEUMA</h3>
                  <p>
                    Projeto de site para a Clínica-Escola CEUMA, com demonstração em vídeo da experiência e das telas.
                  </p>
                  <button
                    className="quiet-button"
                    type="button"
                    data-open-app="projects"
                    onClick={() => openApp('projects')}
                  >
                    Abrir projeto <span>→</span>
                  </button>
                </article>
              </div>
            </section>

            <section className="quick-stats" aria-label="Resumo profissional">
              <article className="stat-card">
                <span className="stat-kicker">Graduação</span>
                <span className="stat-main">Engenharia de Computação</span>
                <span className="stat-sub">Em andamento · desde 2025</span>
              </article>
              <article className="stat-card">
                <span className="stat-kicker">Forma de trabalhar</span>
                <span className="stat-main">Liderança colaborativa</span>
                <span className="stat-sub">Organização e gestão de equipes</span>
              </article>
              <article className="stat-card">
                <span className="stat-kicker">Interesses</span>
                <span className="stat-main">Tecnologia e produto</span>
                <span className="stat-sub">Soluções conectadas a pessoas</span>
              </article>
            </section>
            <footer className="copyright">© 2026 Mickael Fiquene · Portfólio profissional</footer>
          </main>
        </div>

        <div
          className={'window-scrim' + (activeApp ? ' is-open' : '')}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeApp();
          }}
        />
        <section
          className={'app-window' + (activeApp ? ' is-open' : '')}
          role="dialog"
          aria-modal="true"
          aria-hidden={!activeApp}
          aria-labelledby="windowTitle"
        >
          <div className="window-bar">
            <div className="window-controls">
              <button
                ref={closeButtonRef}
                className="window-control close"
                type="button"
                aria-label="Fechar janela"
                data-window-action="close"
                onClick={closeApp}
              />
              <button
                className="window-control minimize"
                type="button"
                aria-label="Minimizar janela"
                data-window-action="minimize"
                onClick={closeApp}
              />
              <button
                className="window-control expand"
                type="button"
                aria-label="Voltar ao início"
                data-window-action="home"
                onClick={closeApp}
              />
            </div>
            <div className="window-title">
              <span>{activeApp ? appNames[activeApp].icon : appNames.projects.icon}</span>
              <strong id="windowTitle">
                {activeApp ? appNames[activeApp].pt : appNames.projects.pt}
              </strong>
            </div>
            <span className="window-hint">Mickael OS · Janela do portfólio</span>
          </div>
          <div className="window-content">
            {activeApp ? appContent[activeApp] : null}
          </div>
        </section>

        <div className="dock" aria-label="Atalhos">
          {Object.entries(appNames).map(([key, app]) => (
            <button
              className="dock-button"
              type="button"
              key={key}
              data-open-app={key}
              data-label={app.pt}
              aria-label={'Abrir ' + app.pt}
              onClick={() => openApp(key)}
            >
              {app.icon}
            </button>
          ))}
        </div>
      </div>
    </TranslatedContent>
  );
}

createRoot(document.getElementById('root')).render(<App />);
