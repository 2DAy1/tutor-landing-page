import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import { LanguageProvider, useLanguage } from '../LanguageContext'

// Test component that uses the context
const TestComponent = () => {
  const { language, toggleLanguage } = useLanguage()
  
  return (
    <div>
      <span data-testid="language">{language}</span>
      <button onClick={toggleLanguage}>Toggle</button>
    </div>
  )
}

describe('LanguageContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('defaults to Ukrainian', () => {
    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>
    )
    
    expect(screen.getByTestId('language')).toHaveTextContent('uk')
  })

  it('toggles language', () => {
    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>
    )
    
    const toggleButton = screen.getByText('Toggle')
    const languageDisplay = screen.getByTestId('language')
    
    expect(languageDisplay).toHaveTextContent('uk')
    
    act(() => {
      toggleButton.click()
    })
    expect(languageDisplay).toHaveTextContent('en')
    
    act(() => {
      toggleButton.click()
    })
    expect(languageDisplay).toHaveTextContent('uk')
  })
})

