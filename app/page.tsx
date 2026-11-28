'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import {
  cockpitQuestions,
  experience,
  experiments,
  navigation,
  projects,
} from './mission-data';
import { RocketSketch } from './rocket-sketch';
import { PROFILE_LINKS, SITE_URL } from './site-config';

const profileStructuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'Abhishek Majumdar',
    description:
      'Abhishek Majumdar is building Pal, a social planning app for friends, and writes about startups, technology and markets.',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/#profile`,
    url: SITE_URL,
    name: 'Abhishek Majumdar | Startups, Products and Writing',
    description:
      'Pal, past projects and independent writing by Abhishek Majumdar.',
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#abhishek-majumdar`,
      name: 'Abhishek Majumdar',
      url: SITE_URL,
      description:
        'A builder and writer testing startup ideas, studying products and markets, and learning in public.',
      sameAs: [
        PROFILE_LINKS.linkedin,
        PROFILE_LINKS.substack,
        PROFILE_LINKS.github,
      ],
      knowsAbout: [
        'Startups',
        'Consumer products',
        'Artificial intelligence',
        'Climate technology',
        'Product research',
        'Social impact',
      ],
    },
    hasPart: [
      { '@type': 'WebPage', name: 'Pal', url: `${SITE_URL}/pal` },
      { '@type': 'WebPage', name: 'HomePlate', url: `${SITE_URL}/homeplate` },
      { '@type': 'WebPage', name: 'Twenty', url: `${SITE_URL}/twenty` },
      { '@type': 'WebPage', name: 'Buddy Up', url: `${SITE_URL}/buddy-up` },
      { '@type': 'WebPage', name: 'Writing', url: `${SITE_URL}/writing` },
    ],
  },
];

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStop, setActiveStop] = useState('launchpad');
  const [selectedProject, setSelectedProject] = useState(0);
  const [selectedQuestion, setSelectedQuestion] = useState(0);
  const canvasRef = useRef<HTMLDivElement>(null);
  const activeStopIndex = Math.max(
    0,
    navigation.findIndex((item) => item.id === activeStop),
  );
  const activeProject = projects[selectedProject];

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const available =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = available > 0 ? window.scrollY / available : 0;
      setScrollProgress(Math.min(1, Math.max(0, nextProgress)));
      frame = 0;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveStop(visible.target.id);
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.2, 0.45] },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const bounds = canvas.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    canvas.style.setProperty('--tilt-x', `${y * -7}deg`);
    canvas.style.setProperty('--tilt-y', `${x * 9}deg`);
    canvas.style.setProperty('--drift-x', `${x * 18}px`);
    canvas.style.setProperty('--drift-y', `${y * 14}px`);
  };

  const resetPointer = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.style.setProperty('--tilt-x', '0deg');
    canvas.style.setProperty('--tilt-y', '0deg');
    canvas.style.setProperty('--drift-x', '0px');
    canvas.style.setProperty('--drift-y', '0px');
  };

  return (
    <main className="mission-site">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileStructuredData).replace(
            /</g,
            '\\u003c',
          ),
        }}
      />
      <div className="flight-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>

      <nav className="mission-nav" aria-label="Primary navigation">
        <a
          className="mission-mark"
          href="#top"
          aria-label="Abhishek Majumdar, home"
        >
          <span>AM</span>
          <small>FLIGHT 001</small>
        </a>
        <div className="mission-nav-links">
          {navigation.map((item) => (
            <a
              className={activeStop === item.id ? 'is-active' : undefined}
              href={`#${item.id}`}
              key={item.id}
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          className="nav-contact"
          href="https://calendar.app.google/s9nLFUV84N37rw9n9"
          target="_blank"
          rel="noreferrer"
        >
          Book a conversation <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <header className="mission-hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="overline">Startups · Products · Writing</p>
          <h1>
            <span className="hero-name">Abhishek Majumdar</span>
            I build
            <span className="hero-outline">to learn.</span>
          </h1>
          <p className="hero-deck">
            Right now I’m building Pal, an app that helps friends in London find
            things to do and make a plan together.
          </p>
          <div className="hero-actions">
            <Link className="primary-action" href="/pal">
              Explore Pal
            </Link>
            <a
              className="text-action"
              href="https://substack.com/@abhishekmaju"
              target="_blank"
              rel="noreferrer"
            >
              Read my Substack ↗
            </a>
          </div>
        </div>

        <div
          className="mission-canvas"
          ref={canvasRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
        >
          <div className="orbit orbit-one" aria-hidden="true" />
          <div className="orbit orbit-two" aria-hidden="true" />
          <div className="rocket-wrap">
            <RocketSketch />
          </div>
          <div className="telemetry telemetry-one">
            <span>Building now</span>
            <strong>Pal · London pilot</strong>
          </div>
          <div className="telemetry telemetry-two">
            <span>Interested in</span>
            <strong>Consumer · AI · Climate</strong>
          </div>
          <div className="telemetry telemetry-three">
            <span>Studying</span>
            <strong>Founders · Markets · Conviction</strong>
          </div>
        </div>

        <div className="hero-status">
          <span>
            <i /> Ideas in motion
          </span>
          <span>Scroll</span>
          <span>Mumbai · Warwick · Manchester</span>
        </div>
      </header>

      <section className="mission-body" aria-label="Portfolio mission">
        <aside className="flight-rail" aria-label="Mission progress">
          <p>FLIGHT PATH</p>
          <div className="rail-line">
            <span style={{ transform: `scaleY(${scrollProgress})` }} />
          </div>
          <div
            className="rail-rocket"
            style={{
              top: `${12 + activeStopIndex * 18.5}%`,
              transform: `translateY(-50%) rotate(${(activeStopIndex - 2) * 1.2}deg)`,
            }}
            aria-hidden="true"
          >
            <RocketSketch compact />
          </div>
          <ol>
            {navigation.map((item, index) => (
              <li
                className={activeStop === item.id ? 'is-active' : undefined}
                key={item.id}
              >
                <a href={`#${item.id}`}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <div className="mission-chapters">
          <section className="chapter launchpad" id="launchpad">
            <div className="chapter-meta">
              <span>01</span>
              <p>About</p>
              <small>Questions, experiments, lessons</small>
            </div>
            <div className="chapter-copy">
              <p className="chapter-kicker">From questions to experiments.</p>
              <h2>I learn by building.</h2>
              <div className="launchpad-columns">
                <p>
                  I grew up in Mumbai and studied Economics at Warwick. I keep
                  returning to one question: what makes an idea worth building?
                </p>
                <p>
                  With{' '}
                  <Link className="inline-project-link" href="/pal">
                    Pal
                  </Link>
                  , I’m testing what it takes for a group chat to turn into a
                  plan people actually follow through on. Then I want to see if
                  they come back to make a second one.
                </p>
              </div>
              <div className="coordinate-strip">
                <span>Notice the friction</span>
                <span>Listen to the people living it</span>
                <span>Build, learn, write it down</span>
              </div>
            </div>
          </section>

          <section className="chapter payload" id="payload">
            <div className="chapter-meta">
              <span>02</span>
              <p>Projects</p>
              <small>Current focus and past work</small>
            </div>
            <div className="chapter-copy">
              <p className="chapter-kicker">Selected work</p>
              <h2>What I’m building now.</h2>
              <div className="payload-layout">
                <div
                  className="payload-index"
                  role="tablist"
                  aria-label="Selected projects"
                >
                  {projects.map((project, index) => (
                    <button
                      className={
                        selectedProject === index ? 'is-active' : undefined
                      }
                      type="button"
                      role="tab"
                      aria-selected={selectedProject === index}
                      aria-controls="project-panel"
                      onClick={() => setSelectedProject(index)}
                      key={project.name}
                    >
                      <span>{project.code}</span>
                      <strong>{project.name}</strong>
                      <i aria-hidden="true">
                        {selectedProject === index ? '●' : '○'}
                      </i>
                    </button>
                  ))}
                </div>
                <article
                  className={`payload-card tone-${activeProject.tone}`}
                  id="project-panel"
                  role="tabpanel"
                >
                  <div className="payload-card-top">
                    <span>{activeProject.type}</span>
                    <span>{activeProject.signal}</span>
                  </div>
                  <h3>{activeProject.name}</h3>
                  <p>{activeProject.description}</p>
                  <ul>
                    {activeProject.evidence.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="project-actions">
                    <Link href={activeProject.path}>
                      {activeProject.detailAction}{' '}
                      <span aria-hidden="true">→</span>
                    </Link>
                    {activeProject.href ? (
                      <a
                        href={activeProject.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {activeProject.action} <span aria-hidden="true">↗</span>
                      </a>
                    ) : null}
                  </div>
                </article>
              </div>
            </div>
          </section>

          <section className="chapter workshop" id="workshop">
            <div className="chapter-meta">
              <span>03</span>
              <p>Prototypes</p>
              <small>Other experiments</small>
            </div>
            <div className="chapter-copy">
              <p className="chapter-kicker">Other experiments</p>
              <h2>Tools built around real problems.</h2>
              <div className="experiment-stack">
                {experiments.map((experiment, index) => (
                  <article className="experiment-module" key={experiment.name}>
                    <span className="experiment-number">0{index + 1}</span>
                    <div>
                      <small>
                        {experiment.code} · {experiment.status}
                      </small>
                      <h3>{experiment.name}</h3>
                      <p>{experiment.description}</p>
                      <div className="experiment-actions">
                        {experiment.path ? (
                          <Link href={experiment.path}>Read more →</Link>
                        ) : null}
                        {experiment.href ? (
                          <a
                            href={experiment.href}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Open project ↗
                          </a>
                        ) : null}
                      </div>
                    </div>
                    <span className="module-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="chapter flight-log" id="flight-log">
            <div className="chapter-meta">
              <span>04</span>
              <p>Flight log</p>
              <small>Experience</small>
            </div>
            <div className="chapter-copy">
              <p className="chapter-kicker">Experience</p>
              <h2>The work behind the building.</h2>
              <div className="log-list">
                {experience.map((item, index) => (
                  <article key={`${item.organisation}-${item.date}`}>
                    <span className="log-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="log-title">
                      <small>{item.date}</small>
                      <h3>{item.organisation}</h3>
                    </div>
                    <div className="log-note">
                      <strong>{item.role}</strong>
                      <p>{item.note}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="chapter transmission" id="transmission">
            <div className="chapter-meta">
              <span>05</span>
              <p>Perspective</p>
              <small>How I think</small>
            </div>
            <div className="chapter-copy">
              <p className="chapter-kicker">A few direct answers</p>
              <h2>How I think about building.</h2>
              <div className="cockpit-panel">
                <div className="cockpit-questions">
                  {cockpitQuestions.map((item, index) => (
                    <button
                      type="button"
                      className={
                        selectedQuestion === index ? 'is-active' : undefined
                      }
                      aria-pressed={selectedQuestion === index}
                      onClick={() => setSelectedQuestion(index)}
                      key={item.question}
                    >
                      <span>Q{index + 1}</span>
                      {item.question}
                    </button>
                  ))}
                </div>
                <div className="cockpit-answer" aria-live="polite">
                  <span>ANSWER / Q{selectedQuestion + 1}</span>
                  <p>{cockpitQuestions[selectedQuestion].answer}</p>
                  <div className="answer-wave" aria-hidden="true">
                    {Array.from({ length: 18 }, (_, index) => (
                      <i
                        key={index}
                        style={{ height: `${18 + ((index * 13) % 42)}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="contact-module">
                <div>
                  <span>Get in touch</span>
                  <h3>Have an idea worth discussing?</h3>
                  <p>
                    Founder conversations and podcast appearances are welcome.
                  </p>
                </div>
                <a
                  href="https://calendar.app.google/s9nLFUV84N37rw9n9"
                  target="_blank"
                  rel="noreferrer"
                >
                  Book a conversation <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </section>

      <footer className="mission-footer">
        <a className="footer-mark" href="#top">
          AM / FLIGHT 001
        </a>
        <p>Builder · Researcher · Writer</p>
        <div>
          <a
            href="https://www.linkedin.com/in/abhishek-majumdar-5964a228a"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://substack.com/@abhishekmaju"
            target="_blank"
            rel="noreferrer"
          >
            Substack ↗
          </a>
          <a href="mailto:amaju2005@gmail.com">Email ↗</a>
        </div>
        <p>UK · India</p>
      </footer>
    </main>
  );
}
