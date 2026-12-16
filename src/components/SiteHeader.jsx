import { Link, useLocation } from 'react-router-dom'
import { APP_NAME } from '../lang'

const LABELS = {
    en: { privacy: 'Privacy', terms: 'Terms', support: 'Support', language: 'Language', pages: 'Pages' },
    tr: { privacy: 'Gizlilik', terms: 'Koşullar', support: 'Destek', language: 'Dil', pages: 'Sayfalar' },
}

export default function SiteHeader({ lang, onLanguage }) {
    const { pathname } = useLocation()
    const labels = LABELS[lang]
    const pages = [['/support', labels.support], ['/privacy-policy', labels.privacy], ['/terms-of-service', labels.terms]]

    return (
        <header className="bg-white border-b border-line">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-3 flex flex-wrap items-center gap-x-8 gap-y-1">
                <Link to="/" className="flex items-center gap-3 mr-auto py-1">
                    <img src={`${import.meta.env.BASE_URL}icon-180.png`} alt="" width="40" height="40" className="rounded-lg" />
                    <span className="text-xl font-bold tracking-tight">{APP_NAME[lang]}</span>
                </Link>
                <div role="group" aria-label={labels.language} className="flex gap-4 sm:order-last">
                    {[['en', 'English'], ['tr', 'Türkçe']].map(([code, name]) => (
                        <button key={code} type="button" lang={code} onClick={() => onLanguage(code)} aria-pressed={lang === code}
                            className={`py-3 font-medium ${lang === code
                                ? 'text-ink underline underline-offset-8 decoration-2 decoration-primary'
                                : 'text-soft hover:text-primary'}`}>
                            {name}
                        </button>
                    ))}
                </div>
                <nav aria-label={labels.pages} className="flex gap-6 basis-full sm:basis-auto">
                    {pages.map(([to, text]) => (
                        <Link key={to} to={to} aria-current={pathname === to ? 'page' : undefined}
                            className={`py-3 font-medium ${pathname === to ? 'text-primary' : 'text-soft hover:text-primary'}`}>
                            {text}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    )
}
