import React from 'react';
import { profile } from '../data/content';
import { useLang } from '../i18n';

export default function Footer() {
    const { t } = useLang();
    return (
        <footer className="flex flex-wrap items-baseline justify-between gap-4 border-t border-line py-8 font-mono text-[13px] text-muted">
            <p>© {new Date().getFullYear()} {profile.fullName}</p>
            <div className="flex gap-6">
                <a href={profile.repo} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
                    {t.source} ↗
                </a>
                <a href="#top" className="transition-colors hover:text-ink">
                    {t.top} ↑
                </a>
            </div>
        </footer>
    );
}
