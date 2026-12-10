import React from 'react';
import { experience, education, skills, localize } from '../data/content';
import { useLang } from '../i18n';
import Section from '../components/Section';
import Bullets from '../components/Bullets';

const pick = (v, lang) => (typeof v === 'string' ? v : v[lang]);

export default function Experience() {
    const { lang, t } = useLang();
    const edu = localize(education, lang);

    return (
        <>
            <Section id="experience" label={t.sections.experience}>
                <div className="space-y-12">
                    {experience.map((e) => {
                        const item = localize(e, lang);
                        return (
                            <article key={item.id}>
                                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                                    <h3 className="font-medium">
                                        {item.role}
                                        <span className="text-muted"> — {item.org}</span>
                                    </h3>
                                    <p className="font-mono text-[13px] text-muted">{item.period}</p>
                                </div>
                                <Bullets items={item.bullets} className="mt-3 max-w-[66ch] text-[15px] text-muted" />
                            </article>
                        );
                    })}
                </div>
            </Section>

            <Section label={t.sections.education}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <p className="font-medium">
                        {edu.school}
                        <span className="text-muted"> — {edu.degree}</span>
                    </p>
                    <p className="font-mono text-[13px] text-muted">
                        {edu.period} {edu.present}
                    </p>
                </div>
                <dl className="mt-8 grid gap-x-8 gap-y-3 text-[15px] sm:grid-cols-[9rem_1fr]">
                    {skills.map((s) => (
                        <React.Fragment key={s.en}>
                            <dt className="font-mono text-[13px] leading-6 text-muted">{s[lang]}</dt>
                            <dd className="-mt-2 sm:mt-0">{pick(s.value, lang)}</dd>
                        </React.Fragment>
                    ))}
                </dl>
            </Section>
        </>
    );
}
