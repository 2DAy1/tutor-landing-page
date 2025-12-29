import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import About from '../About'

// Mock IntersectionObserver for framer-motion
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  observe() {}
  disconnect() {}
  unobserve() {}
}

describe('About Component', () => {
  it('renders title and text', () => {
    const t = {
      title: 'About Me',
      text: 'Test description text',
    }
    
    render(<About t={t} />)
    
    expect(screen.getByText('About Me')).toBeInTheDocument()
    expect(screen.getByText('Test description text')).toBeInTheDocument()
  })
})

