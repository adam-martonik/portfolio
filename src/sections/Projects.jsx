import React from 'react';
import { projects, hackathons, moreProjects, localize } from '../data/content';
import { useLang } from '../i18n';
import Section from '../components/Section';
import Bullets from '../components/Bullets';

function Stack({ items }) {
    return <p className="font-mono text-[13px] leading-relaxed text-muted">{items.join(' · ')}</p>;
}

function ProjectLink({ item }) {
    const { t } = useLang();
    if (!item.link) {
        return <p className="font-mono text-[13px] text-muted">{t.links[item.linkType]}</p>;
    }
    return (
        <a href={item.link} target="_blank" rel="noopener noreferrer" className="link inline-block">
            {t.links[item.linkType]}&nbsp;↗
        </a>
    );
}

function Entry({ item, index }) {
    return (
        <article className="grid gap-4 sm:grid-cols-[3rem_1fr]">
            <span className="font-mono text-sm text-muted sm:pt-2">
                {index != null ? String(index + 1).padStart(2, '0') : ''}
            </span>
            <div className="min-w-0">
                {item.event && <p className="mb-1.5 font-mono text-[13px] text-muted">{item.event}</p>}
                <h3 className="text-2xl font-medium tracking-tight sm:text-[1.7rem] sm:leading-tight">{item.title}</h3>
                <Bullets items={item.bullets} className="mt-5 max-w-[66ch]" />
                <div className="mt-5">
                    <Stack items={item.stack} />
                </div>
                <div className="mt-4">
                    <ProjectLink item={item} />
                </div>
            </div>
        </article>
    );
}

function Row({ item }) {
    return (
        <li className="border-t border-line first:border-t-0">
            <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline"
            >
                <div className="min-w-0">
                    <h4 className="font-medium transition-colors group-hover:text-accent">
                        {item.title}
                        <span className="text-muted"> — {item.subtitle}</span>
                    </h4>
                    <div className="mt-1.5">
                        <Stack items={item.stack} />
                    </div>
                </div>
                <span className="text-[15px] text-muted transition-colors group-hover:text-accent" aria-hidden="true">
                    GitHub&nbsp;↗
                </span>
            </a>
        </li>
    );
}

export default function Projects() {
    const { lang, t } = useLang();

    return (
        <>
            <Section id="projects" label={t.sections.projects}>
                <div className="space-y-16">
                    {projects.map((p, i) => (
                        <Entry key={p.id} item={localize(p, lang)} index={i} />
                    ))}
                </div>
            </Section>

            <Section id="hackathons" label={t.sections.hackathons}>
                <div className="space-y-16">
                    {hackathons.map((p) => (
                        <Entry key={p.id} item={localize(p, lang)} />
                    ))}
                </div>
            </Section>

            <Section label={t.sections.more}>
                <ul className="-mt-5">
                    {moreProjects.map((p) => (
                        <Row key={p.id} item={localize(p, lang)} />
                    ))}
                </ul>
            </Section>
        </>
    );
}
