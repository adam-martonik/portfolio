import React from 'react';
import { personalInfo } from '../data/data';

export default function Footer() {
    return (
        <footer className="flex flex-wrap items-baseline justify-between gap-4 border-t border-line py-8 font-mono text-[13px] text-muted">
            <p>© {new Date().getFullYear()} {personalInfo.fullName}</p>
            <div className="flex gap-6">
                <a
                    href="https://github.com/adam-martonik/portfolio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ink transition-colors"
                >
                    Zdrojový kód ↗
                </a>
                <a href="#top" className="hover:text-ink transition-colors">
                    Hore ↑
                </a>
            </div>
        </footer>
    );
}
