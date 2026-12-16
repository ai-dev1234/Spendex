import { useEffect, useState } from 'react'

// Older visits saved the choice under this key, so it keeps its name.
const KEY = 'spendex-lang'

function initialLanguage() {
    try {
        const saved = localStorage.getItem(KEY)
        if (saved === 'tr' || saved === 'en') return saved
    } catch { /* storage can be blocked */ }
    return navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en'
}

export const APP_NAME = { en: 'Finance', tr: 'Finans' }

export function useLanguage() {
    const [lang, setLang] = useState(initialLanguage)

    useEffect(() => { document.documentElement.lang = lang }, [lang])

    const choose = (next) => {
        setLang(next)
        try { localStorage.setItem(KEY, next) } catch { /* storage can be blocked */ }
    }
    return [lang, choose]
}
