import { aboutData } from '@/data/about';
import { projects, smallProjects } from '@/data/projects';

const links = [
  { label: 'Email', url: 'mailto:ayushmaniar70@gmail.com' },
  { label: 'GitHub', url: 'https://github.com/ayushmaniar' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ayush-maniar' },
  { label: 'X', url: 'https://x.com/AyushManiar' },
  { label: 'Résumé (PDF)', url: '/Ayush_Maniar_Resume.pdf' },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ayush Maniar',
  url: 'https://ayushmaniar.github.io',
  jobTitle: 'Research Scientist',
  worksFor: 'Riot Games',
  alumniOf: ['Indian Institute of Technology Madras', 'University of California San Diego'],
  sameAs: ['https://github.com/ayushmaniar', 'https://www.linkedin.com/in/ayush-maniar', 'https://x.com/AyushManiar'],
};

const external = (url: string) =>
  url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};

export default function Home() {
  return (
    <main className="page">
      <header className="intro">
        <div>
          <h1>Ayush Maniar</h1>
          <p className="lede">I&apos;m a research scientist at Riot Games, working on AI agents: how they reason, how several of them work together, and lately how they can playtest games. I also build tools that let these models do useful things on a real computer.</p>
          <nav aria-label="Elsewhere" className="links">
            {links.map((link) => (
              <a key={link.label} href={link.url} {...external(link.url)}>{link.label}</a>
            ))}
          </nav>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="portrait" src="/Ayush_Maniar_UCSD_ID_PIC.png" alt="Ayush Maniar" width={128} height={128} />
      </header>

      <section aria-labelledby="about">
        <h2 id="about">About</h2>
        {aboutData.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </section>

      <section aria-labelledby="research">
        <h2 id="research">Research and projects</h2>
        {projects.map((project) => (
          <article key={project.id} className="project">
            <a href={project.imageLink} className="shot" {...external(project.imageLink)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
            </a>
            <h3>
              {project.title}
              {project.note && <span className="note">{project.note}</span>}
            </h3>
            {project.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {project.code && <pre><code>{project.code}</code></pre>}
            <p className="project-links">
              {project.links.map((link) => (
                <a key={link.url} href={link.url} {...external(link.url)}>{link.label}</a>
              ))}
            </p>
          </article>
        ))}
      </section>

      <section aria-labelledby="small">
        <h2 id="small">Smaller things</h2>
        <ul className="small-cards">
          {smallProjects.filter((project) => project.image).map((project) => (
            <li key={project.url}>
              <a href={project.url} className="shot" {...external(project.url)} tabIndex={-1}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={project.image} alt={project.imageAlt ?? ''} loading="lazy" />
              </a>
              <div>
                <a href={project.url} className="name" {...external(project.url)}>{project.name}</a>
                <p>{project.description}</p>
              </div>
            </li>
          ))}
        </ul>
        <ul className="small-list">
          {smallProjects.filter((project) => !project.image).map((project) => (
            <li key={project.url}>
              <a href={project.url} {...external(project.url)}>{project.name}</a>
              <span> — {project.description}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="experience">
        <h2 id="experience">Experience</h2>
        <dl className="experience">
          {aboutData.experience.map((item) => (
            <div key={`${item.organization}-${item.years}`}>
              <dt>{item.years}</dt>
              <dd><span className="org">{item.organization}</span>, {item.role}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="footer">
        <p>Write to me at <a href="mailto:ayushmaniar70@gmail.com">ayushmaniar70@gmail.com</a>. I&apos;m happy to talk about agents, research ideas or games.</p>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </main>
  );
}
