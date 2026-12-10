// Unit tests for simple pages/components of the portfolio
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Services from '../pages/Services.jsx'
import Footer from '../components/Footer.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { projectImage } from '../projectImages.js'

describe('Services page', () => {
  it('shows the page title and the three services', () => {
    render(<Services />)

    expect(screen.getByRole('heading', { level: 1, name: 'Services' })).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(3)
    expect(screen.getByText('Database design')).toBeInTheDocument()
  })
})

describe('Footer component', () => {
  it('shows the copyright with the current year and a GitHub link', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    )

    expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()} Lorena`))).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/kcastiblancorojas')
  })
})

describe('PageHeader component', () => {
  it('renders the file label and the title', () => {
    render(<PageHeader file="02" title="All projects" />)

    expect(screen.getByText('FILE 02 /')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'All projects' })).toBeInTheDocument()
  })
})

describe('projectImage helper', () => {
  it('uses the saved image URL when the project has one', () => {
    expect(projectImage({ title: 'Anything', image: 'https://example.com/pic.png' })).toBe('https://example.com/pic.png')
  })

  it('finds a bundled screenshot from the title', () => {
    expect(projectImage({ title: 'Fridge Rescue' })).toBeTruthy()
  })

  it('returns null when nothing matches', () => {
    expect(projectImage({ title: 'Mystery project' })).toBeNull()
  })
})
