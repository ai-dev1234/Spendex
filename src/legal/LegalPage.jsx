import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader'
import { APP_NAME, useLanguage } from '../lang'
import { ISSUES_URL } from './content'

const linkStyle = 'text-primary underline underline-offset-4 decoration-1 hover:decoration-2'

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
    const [lang, choose] = useLanguage()
    const { pathname } = useLocation()
    const page = content[lang]

    useEffect(() => { document.title = `${page.title} – ${APP_NAME[lang]}` }, [lang, page.title])
    useEffect(() => { window.scrollTo(0, 0) }, [pathname])

    return (
        <>
            <SiteHeader lang={lang} onLanguage={choose} />

            <main className="w-full max-w-3xl mx-auto px-6 pt-12 pb-20">
                <h1 className="heading">{page.title}</h1>
                {page.updated && <p className="mt-3 text-soft">{page.updated}</p>}
                <p className="mt-6 text-lg leading-relaxed">{page.intro}</p>

                {page.contact && (
                    <section className="mt-10 p-6 rounded-lg bg-white border border-line">
                        <h2 className="text-xl font-bold">{page.contact.title}</h2>
                        <p className="mt-3 leading-relaxed text-ink">{page.contact.text}</p>
                        <a href={`${ISSUES_URL}/new`} target="_blank" rel="noreferrer"
                            className="inline-block mt-5 px-6 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-ink">
                            {page.contact.button}
                        </a>
                    </section>
                )}

                {page.sections.map((section) => (
                    <section key={section.title} className="mt-10">
                        <h2 className="text-xl font-bold">{section.title}</h2>
                        <div className="mt-3 space-y-4 leading-relaxed text-ink">
                            {section.body.map((item, i) => <Block key={i} item={item} />)}
                        </div>
                    </section>
                ))}
            </main>
        </>
    )
}
