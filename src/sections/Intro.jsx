import React from 'react';
import { personalInfo } from '../data/data';
import Section from '../components/Section';

export default function Intro() {
    return (
        <>
            <div className="pt-16 pb-20 md:pt-28 md:pb-28">
                <h1 className="text-[2.6rem] leading-[1.05] font-medium tracking-[-0.03em] sm:text-6xl md:text-7xl">
                    {personalInfo.fullName}
                </h1>
                <p className="mt-6 max-w-[38ch] text-xl leading-snug text-muted sm:text-2xl">
                    {personalInfo.lead}
                </p>
                <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-muted">
                    <li>{personalInfo.location}</li>
                    <li>TUKE, Informatika</li>
                    <li className="text-ink">
                        <span aria-hidden="true" className="mr-2 inline-block h-[7px] w-[7px] bg-accent align-middle" />
                        {personalInfo.availability}
                    </li>
                </ul>
            </div>

            <Section label="Teraz">
                <dl className="grid gap-8 sm:grid-cols-2 sm:gap-10">
                    {personalInfo.workplaces.map((w) => (
                        <div key={w.company}>
                            <dt className="font-medium">{w.role}</dt>
                            <dd className="mt-1 text-muted">{w.company}</dd>
                            <dd className="mt-3 text-[15px] leading-relaxed text-muted">{w.desc}.</dd>
                        </div>
                    ))}
                </dl>
            </Section>
        </>
    );
}
