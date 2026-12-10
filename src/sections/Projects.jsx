import React from 'react';
import { projects } from '../data/data';
import Section from '../components/Section';

const linkLabel = (p) => p.buttonText || 'Pozrieť projekt';

function Stack({ items }) {
    return (
        <p className="font-mono text-[13px] leading-relaxed text-muted">
            {items.join(' · ')}
        </p>
    );
}

function Featured({ project, index }) {
    return (
        <article className="grid gap-4 sm:grid-cols-[3rem_1fr]">
            <span className="font-mono text-sm text-muted sm:pt-2">{String(index + 1).padStart(2, '0')}</span>
            <div>
                <h3 className="text-2xl font-medium tracking-tight sm:text-[1.75rem]">{project.title}</h3>
                <p className="mt-1 text-muted">{project.subtitle}</p>
                <p className="mt-5 max-w-[64ch] leading-relaxed">{project.description}</p>
                <div className="mt-5">
                    <Stack items={project.techStack} />
                </div>
                <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link mt-5 inline-block"
                >
                    {linkLabel(project)}&nbsp;↗
                </a>
            </div>
        </article>
    );
}

function Row({ project }) {
    return (
        <li className="border-t border-line first:border-t-0">
            <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[1fr_auto]"
            >
                <div className="min-w-0">
                    <h4 className="font-medium transition-colors group-hover:text-accent">{project.title}</h4>
                    <p className="mt-0.5 text-[15px] text-muted">{project.subtitle}</p>
                    <p className="mt-3 max-w-[64ch] text-[15px] leading-relaxed text-muted">{project.description}</p>
                    <div className="mt-3">
                        <Stack items={project.techStack} />
                    </div>
                </div>
                <span className="text-[15px] text-muted transition-colors group-hover:text-accent sm:text-right">
                    {linkLabel(project)}&nbsp;↗
                </span>
            </a>
        </li>
    );
}

export default function Projects() {
    const featured = projects.filter((p) => p.highlighted);
    const rest = projects.filter((p) => !p.highlighted);

    return (
        <>
            <Section id="projekty" label="Projekty">
                <div className="space-y-16">
                    {featured.map((p, i) => (
                        <Featured key={p.id} project={p} index={i} />
                    ))}
                </div>
            </Section>

            <Section label="Ďalšie">
                <ul className="-mt-6">
                    {rest.map((p) => (
                        <Row key={p.id} project={p} />
                    ))}
                </ul>
            </Section>
        </>
    );
}
