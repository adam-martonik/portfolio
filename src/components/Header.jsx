import React from 'react';
import { LANGS, profile } from '../data/content';
import { useLang } from '../i18n';

function LangSwitch() {
    const { lang, setLang, t } = useLang();
    return (
        <div role="group" aria-label={t.language} className="flex items-baseline font-mono text-[13px]">
            {LANGS.map((l, i) => (
                <React.Fragment key={l}>
                    {i > 0 && <span aria-hidden="true" className="px-1.5 text-line">/</span>}
                    <button
                        type="button"
                        onClick={() => setLang(l)}
                        aria-pressed={lang === l}
                        lang={l}
                        className={`cursor-pointer uppercase transition-colors ${
                            lang === l ? 'text-ink underline decoration-1 underline-offset-4' : 'text-muted hover:text-ink'
                        }`}
                    >
                        {l}
                    </button>
                </React.Fragment>
            ))}
        </div>
    );
}

export default function Header() {
    const { t } = useLang();
    const links = [
        { name: t.nav.projects, href: '#projects' },
        { name: t.nav.experience, href: '#experience' },
        { name: t.nav.contact, href: '#contact' },
    ];

    return (
        <header id="top" className="flex items-baseline justify-between gap-6 py-7 text-[15px]">
            <a href="#top" className="font-medium tracking-tight transition-colors hover:text-accent">
                {profile.fullName}
            </a>
            <div className="flex items-baseline gap-6 sm:gap-8">
                <nav aria-label="Menu" className="hidden items-baseline gap-7 sm:flex">
                    {links.map((l) => (
                        <a key={l.href} href={l.href} className="text-muted transition-colors hover:text-ink">
                            {l.name}
                        </a>
                    ))}
                </nav>
                <LangSwitch />
            </div>
        </header>
    );
}
