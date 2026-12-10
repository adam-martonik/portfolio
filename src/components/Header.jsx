import React from 'react';
import { personalInfo } from '../data/data';

const links = [
    { name: 'Projekty', href: '#projekty' },
    { name: 'Kontakt', href: '#kontakt' },
];

export default function Header() {
    return (
        <header id="top" className="flex items-baseline justify-between gap-6 py-7 text-[15px]">
            <a href="#top" className="font-medium tracking-tight hover:text-accent transition-colors">
                {personalInfo.fullName}
            </a>
            <nav aria-label="Hlavná navigácia" className="flex items-baseline gap-5 sm:gap-7">
                {links.map((l) => (
                    <a key={l.href} href={l.href} className="text-muted hover:text-ink transition-colors">
                        {l.name}
                    </a>
                ))}
                <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden text-muted hover:text-ink transition-colors sm:inline"
                >
                    GitHub&nbsp;↗
                </a>
            </nav>
        </header>
    );
}
