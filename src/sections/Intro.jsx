import React from 'react';
import { profile } from '../data/content';
import { useLang } from '../i18n';

export default function Intro() {
    const { t } = useLang();
    return (
        <div className="pt-14 pb-20 md:pt-24 md:pb-28">
            <h1 className="text-[2.6rem] leading-[1.05] font-medium tracking-[-0.03em] sm:text-6xl md:text-7xl">
                {profile.fullName}
            </h1>
            <p className="mt-7 max-w-[40ch] text-xl leading-snug sm:text-2xl">{t.lead}</p>
            <p className="mt-6 max-w-[62ch] leading-relaxed text-muted">{t.body}</p>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-muted">
                <li>{t.location}</li>
                <li>{t.school}</li>
                <li className="text-ink">
                    <span aria-hidden="true" className="mr-2 inline-block h-[7px] w-[7px] bg-accent align-middle" />
                    {t.availability}
                </li>
            </ul>
        </div>
    );
}
