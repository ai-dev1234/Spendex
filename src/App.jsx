import React from 'react'
import { HashRouter as Router, Routes, Route, Outlet } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Support from './pages/Support'
import TermsOfService from './pages/TermsOfService'

// The legal pages bring their own header, without the marketing links.
const Marketing = () => (
  <>
    <Header />
    <Outlet />
    <Footer />
  </>
)

function App() {
  return (
    <Router>
      <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 selection:bg-primary/20 min-h-screen flex flex-col">
        <Routes>
          <Route element={<Marketing />}>
            <Route path="/" element={<Home />} />
          </Route>
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/support" element={<Support />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
