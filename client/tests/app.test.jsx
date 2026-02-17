import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '../src/App'

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />)
    expect(screen.getByText('TRUE RELIGION')).toBeDefined()
  })

  it('has navigation links', () => {
    render(<App />)
    expect(screen.getByText('Home')).toBeDefined()
    expect(screen.getByText('Shop')).toBeDefined()
    expect(screen.getByText('Cart')).toBeDefined()
    expect(screen.getByText('Login')).toBeDefined()
  })
})
