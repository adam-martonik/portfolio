import React, { createContext, useContext, useEffect, useState } from 'react';
import { LANGS, ui } from './data/content';

const LangContext = createContext(null);

function readStored() {
    try {
        return localStorage.getItem('lang');
    } catch {
        return null;
    }
}

// Poradie: ?lang= v URL, uložená voľba, jazyk prehliadača (sk/cs → SK, inak EN).
function initialLang() {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (LANGS.includes(fromUrl)) return fromUrl;
    const stored = readStored();
    if (LANGS.includes(stored)) return stored;
    return /^(sk|cs)\b/i.test(navigator.language || '') ? 'sk' : 'en';
}

export function LangProvider({ children }) {
    const [lang, setLang] = useState(initialLang);

    useEffect(() => {
        const t = ui[lang];
        document.documentElement.lang = lang;
        document.title = t.title;
        document.querySelector('meta[name="description"]')?.setAttribute('content', t.description);
        try {
            localStorage.setItem('lang', lang);
        } catch {
            /* súkromný režim: voľba sa len neuloží */
        }
    }, [lang]);

    return <LangContext.Provider value={{ lang, setLang, t: ui[lang] }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
