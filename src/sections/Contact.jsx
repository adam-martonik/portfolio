import React from 'react';
import { personalInfo } from '../data/data';
import Section from '../components/Section';

export default function Contact() {
    const channels = [
        { label: 'Telefón', value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s+/g, '')}` },
        { label: 'GitHub', value: 'adam-martonik', href: personalInfo.github, external: true },
        { label: 'LinkedIn', value: 'Adam Martonik', href: personalInfo.linkedin, external: true },
    ];

    return (
        <>
            <Section label="Mimo kódu">
                <p className="max-w-[60ch] leading-relaxed">{personalInfo.interests}</p>
            </Section>

            <Section id="kontakt" label="Kontakt">
                <p className="max-w-[46ch] text-muted">
                    {personalInfo.availability}. Najrýchlejšie ma zastihnete e-mailom.
                </p>
                <a
                    href={`mailto:${personalInfo.email}`}
                    className="link mt-5 inline-block text-2xl font-medium tracking-tight break-all sm:text-4xl"
                >
                    {personalInfo.email}
                </a>
                <dl className="mt-10 grid max-w-md grid-cols-[6rem_1fr] gap-y-3 text-[15px]">
                    {channels.map((c) => (
                        <React.Fragment key={c.label}>
                            <dt className="font-mono text-[13px] leading-6 text-muted">{c.label}</dt>
                            <dd>
                                <a
                                    href={c.href}
                                    className="link"
                                    {...(c.external && { target: '_blank', rel: 'noopener noreferrer' })}
                                >
                                    {c.value}
                                    {c.external && <>&nbsp;↗</>}
                                </a>
                            </dd>
                        </React.Fragment>
                    ))}
                </dl>
            </Section>
        </>
    );
}
