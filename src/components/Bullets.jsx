import React from 'react';

export default function Bullets({ items, className = '' }) {
    return (
        <ul className={`space-y-2 ${className}`}>
            {items.map((b) => (
                <li key={b} className="relative pl-5 leading-relaxed before:absolute before:left-0 before:text-muted before:content-['–']">
                    {b}
                </li>
            ))}
        </ul>
    );
}
