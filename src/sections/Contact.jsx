import React from 'react';
import { profile } from '../data/content';
import { useLang } from '../i18n';
import Section from '../components/Section';

export default function Contact() {
    const { t } = useLang();
    const channels = [
        { label: t.phone, value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, '')}` },
        { label: 'GitHub', value: 'adam-martonik', href: profile.github, external: true },
        { label: 'LinkedIn', value: profile.fullName, href: profile.linkedin, external: true },
    ];

    return (
        <>
            <Section label={t.sections.interests}>
                <p className="max-w-[60ch] leading-relaxed">{t.interests}</p>
            </Section>

            <Section id="contact" label={t.sections.contact}>
                <p className="max-w-[46ch] text-muted">{t.contactText}</p>
                <a
                    href={`mailto:${profile.email}`}
                    className="link mt-5 inline-block text-2xl font-medium tracking-tight break-all sm:text-4xl"
                >
                    {profile.email}
                </a>
                <dl className="mt-10 grid max-w-md grid-cols-[6rem_1fr] gap-y-3 text-[15px]">
                    {channels.map((c) => (
                        <React.Fragment key={c.href}>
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
