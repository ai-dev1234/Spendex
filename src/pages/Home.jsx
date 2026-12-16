import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader'
import { useLanguage } from '../lang'
import { APP_STORE_URL, home } from './homeContent'

const TONES = { mint: 'bg-mint', apricot: 'bg-apricot', blue: 'bg-sky', pink: 'bg-rose' }

const Phone = ({ name, lang, alt, eager }) => (
    <img src={`${import.meta.env.BASE_URL}img/${name}-${lang}.webp`} alt={alt} width="660" height="1434"
        loading={eager ? 'eager' : 'lazy'} className="phone" />
)

const Download = ({ children, className }) => (
    <a href={APP_STORE_URL} className={`inline-block px-7 py-4 rounded-lg text-lg font-bold ${className}`}>{children}</a>
)

const Value = ({ value, page }) => {
    if (value === true) return page.included
    if (value === false) return <span className="text-soft font-normal">{page.missing}</span>
    return value
}

export default function Home() {
    const [lang, choose] = useLanguage()
    const { pathname } = useLocation()
    const page = home[lang]

    useEffect(() => { document.title = page.title }, [page.title])
    useEffect(() => { window.scrollTo(0, 0) }, [pathname])

    return (
        <>
            <SiteHeader lang={lang} onLanguage={choose} />
            <main>
                <section className="bg-primary text-white">
                    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 lg:py-20 grid gap-12 md:grid-cols-[1fr_320px] lg:gap-20 items-center">
                        <div className="max-w-2xl">
                            <h1 className="display">{page.headline}</h1>
                            <p className="mt-7 text-xl leading-relaxed">{page.lead}</p>
                            <Download className="mt-9 bg-white text-primary hover:bg-mint">{page.download}</Download>
                            <p className="mt-5">{page.requires}</p>
                            <p className="mt-9 pt-6 border-t border-white/30 leading-relaxed">{page.rename}</p>
                        </div>
                        <Phone name="home" lang={lang} alt={page.homeAlt} eager />
                    </div>
                </section>

                <div className="grid md:grid-cols-2">
                    {page.features.map((feature) => (
                        <section key={feature.image} className={`${TONES[feature.tone]} px-5 sm:px-8 lg:px-14 py-14 lg:py-20`}>
                            <div className="max-w-md mx-auto h-full flex flex-col">
                                <h2 className="heading">{feature.title}</h2>
                                <p className="mt-4 mb-10 text-lg leading-relaxed">{feature.text}</p>
                                <div className="mt-auto"><Phone name={feature.image} lang={lang} alt={feature.alt} /></div>
                            </div>
                        </section>
                    ))}
                </div>

                <section className="bg-white">
                    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
                        <h2 className="heading">{page.plansTitle}</h2>
                        <p className="mt-4 max-w-2xl text-lg leading-relaxed">{page.plansLead}</p>
                        <table className="mt-10 w-full text-left sm:text-lg">
                            <thead>
                                <tr className="border-b-2 border-ink">
                                    {page.columns.map((text, i) => (text
                                        ? <th key={i} scope="col" className="py-3 pl-4 font-bold">{text}</th>
                                        : <td key={i} />))}
                                </tr>
                            </thead>
                            <tbody>
                                {page.plans.map(([name, free, premium]) => (
                                    <tr key={name} className="border-b border-line align-top">
                                        <th scope="row" className="py-4 font-medium w-1/2">{name}</th>
                                        <td className="py-4 pl-4"><Value value={free} page={page} /></td>
                                        <td className="py-4 pl-4 font-bold text-primary"><Value value={premium} page={page} /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="bg-night text-white">
                    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
                        <h2 className="heading max-w-xl">{page.privacyTitle}</h2>
                        <div className="mt-8 grid md:grid-cols-2 gap-8 lg:gap-16 text-lg leading-relaxed">
                            {page.privacy.map((text) => <p key={text}>{text}</p>)}
                        </div>
                        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 text-lg">
                            <Download className="bg-white text-primary hover:bg-mint">{page.download}</Download>
                            <Link to="/privacy-policy" className="py-3 font-medium underline underline-offset-4 hover:decoration-2">{page.privacyLink}</Link>
                            <Link to="/support" className="py-3 font-medium underline underline-offset-4 hover:decoration-2">{page.supportLink}</Link>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}
