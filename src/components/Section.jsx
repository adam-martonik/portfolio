import React from 'react';

// Riadok stránky: popis vľavo, obsah vpravo. Na mobile pod sebou.
export default function Section({ id, label, children }) {
    return (
        <section
            id={id}
            aria-label={label}
            className="grid scroll-mt-8 gap-6 border-t border-line py-14 md:grid-cols-[11rem_1fr] md:gap-10 md:py-20"
        >
            <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-muted md:pt-1.5">{label}</h2>
            <div className="min-w-0">{children}</div>
        </section>
    );
}
