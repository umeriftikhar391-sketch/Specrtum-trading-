import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ImgHTMLAttributes } from 'react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('next/navigation', () => ({ usePathname: () => '/' }))
vi.mock('next/image', () => ({
  default: (props: ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean; quality?: number }) => {
    const rest = { ...props }
    delete rest.priority
    delete rest.quality
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...rest} alt={rest.alt ?? ''} />
  },
}))

import { CoverageExplorer } from '@/components/CoverageExplorer'
import { EnquiryComposer } from '@/components/EnquiryComposer'
import { Header } from '@/components/Header'
import { ComparisonTable } from '@/components/ui/ComparisonTable'
import { getProduct, ppfComparison as comparison } from '@/data/products'
import { packages } from '@/data/coverage'

describe('Header', () => {
  it('opens and closes the mobile menu with the toggle and Escape', async () => {
    const user = userEvent.setup()
    render(<Header />)
    const toggle = screen.getByRole('button', { name: 'Open menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await user.click(toggle)
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('navigation', { name: 'Mobile' })).toBeVisible()
    await user.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('locks page scroll while the mobile menu is open', async () => {
    const user = userEvent.setup()
    render(<Header />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(document.documentElement.style.overflow || document.body.style.overflow).toBe('hidden')
    await user.click(screen.getByRole('button', { name: 'Close menu' }))
    expect(document.documentElement.style.overflow || document.body.style.overflow).toBe('')
  })

  it('opens the Films mega menu with every category and product', async () => {
    const user = userEvent.setup()
    render(<Header />)
    const primary = screen.getByRole('navigation', { name: 'Primary' })
    const films = within(primary).getByRole('button', { name: /Films/ })
    await user.click(films)
    expect(films).toHaveAttribute('aria-expanded', 'true')
    const menu = document.getElementById('films-menu')!
    expect(menu).toBeVisible()
    for (const slug of ['window-film', 'paint-protection-film', 'car-wrap-film', 'protection-wrap-film', 'series-50', 'crystalline', 'protection-wrap']) {
      expect(menu.querySelector(`a[href="/films/${slug}"]`)).not.toBeNull()
    }
    await user.keyboard('{Escape}')
    expect(films).toHaveAttribute('aria-expanded', 'false')
  })

  it('marks the current page link', () => {
    render(<Header />)
    const primary = screen.getByRole('navigation', { name: 'Primary' })
    expect(within(primary).getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
  })
})

describe('EnquiryComposer', () => {
  const renderForm = () => render(<EnquiryComposer whatsappNumber="" intro={<h2>Quote</h2>} />)

  it('shows an error summary and field errors when submitted empty', async () => {
    const user = userEvent.setup()
    renderForm()
    await user.click(screen.getByRole('button', { name: /Copy Enquiry/ }))
    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent(/name/i)
    expect(screen.getByLabelText(/Your name/)).toHaveAttribute('aria-invalid', 'true')
  })

  it('rejects an invalid email and a past preferred date', async () => {
    const user = userEvent.setup()
    renderForm()
    await user.type(screen.getByLabelText(/Email/), 'not-an-email')
    fireEvent.change(screen.getByLabelText(/Preferred date/), { target: { value: '2000-01-01' } })
    await user.click(screen.getByRole('button', { name: /Copy Enquiry/ }))
    expect(screen.getByLabelText(/Email/)).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText(/Preferred date/)).toHaveAttribute('aria-invalid', 'true')
  })

  it('copies a complete enquiry and confirms success', async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    renderForm()
    await user.type(screen.getByLabelText(/Your name/), 'Ali')
    await user.type(screen.getByLabelText(/Vehicle make/), 'Toyota')
    await user.type(screen.getByLabelText(/^Model/), 'Corolla')
    await user.type(screen.getByLabelText(/^Year/), '2023')
    await user.click(screen.getByLabelText(/Full front/))
    await user.selectOptions(screen.getByRole('combobox', { name: /^Product/ }), 'pro-series-200')
    await user.click(screen.getByRole('button', { name: /Copy Enquiry/ }))
    expect(writeText).toHaveBeenCalledOnce()
    const message = writeText.mock.calls[0][0] as string
    expect(message).toContain('2023 Toyota Corolla')
    expect(message).toContain('Pro Series 200')
    expect(await screen.findByText(/copied/i)).toBeInTheDocument()
  })

  it('sends nothing when the honeypot is filled', async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    const { container } = renderForm()
    await user.type(screen.getByLabelText(/Your name/), 'Bot')
    await user.type(screen.getByLabelText(/Vehicle make/), 'X')
    await user.type(screen.getByLabelText(/^Model/), 'Y')
    await user.type(screen.getByLabelText(/^Year/), '2020')
    await user.click(screen.getByLabelText(/Full body/))
    fireEvent.change(container.querySelector('input[id$="-company"]')!, { target: { value: 'spam co' } })
    await user.click(screen.getByRole('button', { name: /Copy Enquiry/ }))
    expect(writeText).not.toHaveBeenCalled()
  })
})

describe('ComparisonTable', () => {
  it('renders one column per compared film and one row per data row', () => {
    render(<ComparisonTable table={comparison} />)
    const table = screen.getByRole('table')
    const headers = within(table).getAllByRole('columnheader')
    expect(headers).toHaveLength(comparison.columns.length + 1)
    for (const slug of comparison.columns) {
      expect(within(table).getByText(getProduct(slug)!.shortName)).toBeInTheDocument()
    }
    expect(within(table).getAllByRole('rowheader')).toHaveLength(comparison.rows.length)
    expect(within(table).getByText('Recommended')).toBeInTheDocument()
  })
})

describe('CoverageExplorer', () => {
  it('highlights the zones of the chosen package on the diagram', async () => {
    const user = userEvent.setup()
    const { container } = render(<CoverageExplorer />)
    const lit = () =>
      [...container.querySelectorAll('[data-zone]')]
        .filter((g) => g.classList.contains('on'))
        .map((g) => g.getAttribute('data-zone'))
    const full = packages.find((p) => p.id === 'full-front')!
    expect(new Set(lit())).toEqual(new Set(full.zones))

    await user.click(screen.getByLabelText(/Full body/))
    const body = packages.find((p) => p.id === 'full-body')!
    expect(new Set(lit())).toEqual(new Set(body.zones))
  })

  it('explains a zone when it is selected', async () => {
    const user = userEvent.setup()
    render(<CoverageExplorer />)
    const hood = screen.getByRole('button', { name: /^Hood/ })
    await user.click(hood)
    expect(hood).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText(/Stone chips and stains, especially along the leading edge/)).toBeInTheDocument()
  })
})
