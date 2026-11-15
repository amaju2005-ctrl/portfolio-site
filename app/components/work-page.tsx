import Link from 'next/link';

import { PROFILE_LINKS, SITE_URL } from '../site-config';
import type { WorkPageData } from '../work-pages';
import { workPageUrl } from '../work-pages';

export function WorkPage({ data }: { data: WorkPageData }) {
  const pageUrl = workPageUrl(data);
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: `${data.title} | Abhishek Majumdar`,
      description: data.description,
      isPartOf: {
        '@id': `${SITE_URL}/#website`,
      },
      author: {
        '@id': `${SITE_URL}/#abhishek-majumdar`,
      },
      about: {
        '@type': 'Thing',
        name: data.title,
        description: data.description,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: data.title,
          item: pageUrl,
        },
      ],
    },
  ];

  return (
    <main className="work-site">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

      <nav className="work-nav" aria-label="Project navigation">
        <Link className="work-nav-mark" href="/">
          AM / FLIGHT 001
        </Link>
        <div>
          <Link href="/#payload">All work</Link>
          <a href={PROFILE_LINKS.calendar} target="_blank" rel="noreferrer">
            Book a conversation ↗
          </a>
        </div>
      </nav>

      <article>
        <header className="work-hero">
          <div className="work-hero-meta">
            <span>{data.code}</span>
            <span>{data.eyebrow}</span>
            <span>{data.status}</span>
          </div>
          <Link className="work-back" href="/#payload">
            ← Back to portfolio
          </Link>
          <h1>{data.title}</h1>
          <p>{data.introduction}</p>
          <div className="work-actions">
            {data.links.map((link, index) => (
              <a
                className={index === 0 ? 'work-primary' : 'work-secondary'}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                key={link.href}
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </header>

        <section className="work-proof" aria-label={`${data.title} summary`}>
          {data.proof.map((item) => (
            <div key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </section>

        <section className="work-sections">
          {data.sections.map((section, index) => (
            <article key={section.label}>
              <div className="work-section-label">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{section.label}</p>
              </div>
              <div>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="work-next">
          <span>Continue exploring</span>
          <Link href={data.next.href}>{data.next.label} →</Link>
        </section>
      </article>

      <footer className="work-footer">
        <Link href="/">Abhishek Majumdar</Link>
        <span>Builder · Researcher · Writer</span>
        <div>
          <a href={PROFILE_LINKS.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a href={PROFILE_LINKS.substack} target="_blank" rel="noreferrer">
            Substack ↗
          </a>
        </div>
      </footer>
    </main>
  );
}
