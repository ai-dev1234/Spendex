import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ISSUES_URL } from './content'

const LABELS = {
    en: { privacy: 'Privacy', terms: 'Terms', support: 'Support', language: 'Language' },
    tr: { privacy: 'Gizlilik', terms: 'Koşullar', support: 'Destek', language: 'Dil' },
}

const linkStyle = 'text-primary dark:text-blue-300 underline underline-offset-4 decoration-1 hover:decoration-2'

function initialLanguage() {
    try {
        const saved = localStorage.getItem('spendex-lang')
        if (saved === 'tr' || saved === 'en') return saved
    } catch { /* storage can be blocked */ }
    return navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en'
}

const outside = (item) => (
    <a className={linkStyle} href={item.href} target="_blank" rel="noreferrer">{item.text}</a>
)

function Block({ item }) {
    if (Array.isArray(item)) {
        return (
            <ul className="list-disc pl-5 space-y-2">
                {item.map((entry, i) => <li key={i}>{typeof entry === 'string' ? entry : outside(entry)}</li>)}
            </ul>
        )
    }
    return <p>{typeof item === 'string' ? item : outside(item)}</p>
}

export default function LegalPage({ content }) {
    const [lang, setLang] = useState(initialLanguage)
    const { pathname } = useLocation()
    const page = content[lang]
    const labels = LABELS[lang]

    useEffect(() => {
        document.documentElement.lang = lang
        document.title = `${page.title} – Spendex`
        return () => {
            document.documentElement.lang = 'en'
            document.title = 'spendex'
        }
    }, [lang, page.title])

    useEffect(() => { window.scrollTo(0, 0) }, [pathname])

    const choose = (next) => {
        setLang(next)
        try { localStorage.setItem('spendex-lang', next) } catch { /* storage can be blocked */ }
    }

    const tabs = [['/privacy-policy', labels.privacy], ['/terms-of-service', labels.terms], ['/support', labels.support]]

    return (
        <>
            <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-3xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
                    <span className="text-xl font-bold tracking-tight">Spendex</span>
                    <nav className="flex gap-6">
                        {tabs.map(([to, text]) => (
                            <Link key={to} to={to} aria-current={pathname === to ? 'page' : undefined}
                                className={`py-2 text-base font-medium ${pathname === to
                                    ? 'text-primary dark:text-blue-300' : 'text-slate-600 dark:text-slate-300 hover:text-primary'}`}>
                                {text}
                            </Link>
                        ))}
                    </nav>
                </div>
            </header>

            <main className="flex-grow w-full max-w-3xl mx-auto px-6 pt-12 pb-20">
                <div role="group" aria-label={labels.language} className="flex gap-6 mb-8">
                    {[['en', 'English'], ['tr', 'Türkçe']].map(([code, name]) => (
                        <button key={code} type="button" lang={code} onClick={() => choose(code)} aria-pressed={lang === code}
                            className={`py-2 text-base font-medium ${lang === code
                                ? 'text-slate-900 dark:text-white underline underline-offset-8 decoration-2'
                                : 'text-slate-600 dark:text-slate-300 hover:text-primary'}`}>
                            {name}
                        </button>
                    ))}
                </div>

                <h1 className="text-4xl font-bold tracking-tight">{page.title}</h1>
                {page.updated && <p className="mt-3 text-slate-600 dark:text-slate-300">{page.updated}</p>}
                <p className="mt-6 text-lg leading-relaxed">{page.intro}</p>

                {page.contact && (
                    <section className="mt-10 p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                        <h2 className="text-xl font-bold">{page.contact.title}</h2>
                        <p className="mt-3 leading-relaxed text-slate-700 dark:text-slate-200">{page.contact.text}</p>
                        <a href={`${ISSUES_URL}/new`} target="_blank" rel="noreferrer"
                            className="inline-block mt-5 px-6 py-3 rounded-lg bg-primary text-white font-semibold hover:opacity-90">
                            {page.contact.button}
                        </a>
                    </section>
                )}

                {page.sections.map((section) => (
                    <section key={section.title} className="mt-10">
                        <h2 className="text-xl font-bold">{section.title}</h2>
                        <div className="mt-3 space-y-4 leading-relaxed text-slate-700 dark:text-slate-200">
                            {section.body.map((item, i) => <Block key={i} item={item} />)}
                        </div>
                    </section>
                ))}
            </main>
        </>
    )
}
