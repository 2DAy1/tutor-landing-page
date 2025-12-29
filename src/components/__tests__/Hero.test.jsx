import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import Hero from '../Hero'

describe('Hero Component', () => {
  it('renders title and subtitle', () => {
    const t = {
      title: 'Test Title',
      subtitle: 'Test Subtitle',
      cta: 'Test CTA',
    }
    
    render(<Hero t={t} />)
    
    expect(screen.getByText('Test Title')).toBeInTheDocument()
    expect(screen.getByText('Test Subtitle')).toBeInTheDocument()
    expect(screen.getByText('Test CTA')).toBeInTheDocument()
  })

  it('has a button that scrolls to contact section', () => {
    const t = {
      title: 'Test Title',
      subtitle: 'Test Subtitle',
      cta: 'Test CTA',
    }
    
    // Create a mock element
    const mockElement = document.createElement('div')
    mockElement.id = 'contact'
    mockElement.scrollIntoView = vi.fn()
    document.body.appendChild(mockElement)
    
    render(<Hero t={t} />)
    
    const button = screen.getByText('Test CTA')
    button.click()
    
    expect(mockElement.scrollIntoView).toHaveBeenCalled()
    
    // Cleanup
    document.body.removeChild(mockElement)
  })
})

