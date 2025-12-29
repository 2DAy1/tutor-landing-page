import { useState } from 'react'
import LandingPage from './components/LandingPage'
import { LanguageProvider } from './contexts/LanguageContext'

function App() {
  return (
    <LanguageProvider>
      <LandingPage />
    </LanguageProvider>
  )
}

export default App

