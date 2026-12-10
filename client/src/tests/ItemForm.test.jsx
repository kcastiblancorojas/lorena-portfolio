// Unit tests for the reusable admin form (used to add/edit projects and education)
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import ItemForm from '../components/ItemForm.jsx'

const fields = [
  { name: 'title', label: 'Title', required: true },
  { name: 'description', label: 'Description', type: 'textarea', required: true },
  { name: 'completion', label: 'Completion date', type: 'date' },
]

describe('ItemForm component', () => {
  it('renders one input for every field', () => {
    render(<ItemForm fields={fields} submitLabel="Add" onSave={vi.fn()} onCancel={vi.fn()} />)

    expect(screen.getByLabelText('Title')).toBeInTheDocument()
    expect(screen.getByLabelText('Description')).toBeInTheDocument()
    expect(screen.getByLabelText('Completion date')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument()
  })

  it('shows validation errors and does not save when required fields are empty', async () => {
    const onSave = vi.fn()
    render(<ItemForm fields={fields} submitLabel="Add" onSave={onSave} onCancel={vi.fn()} />)

    await userEvent.click(screen.getByRole('button', { name: 'Add' }))

    expect(screen.getByText('Title is required')).toBeInTheDocument()
    expect(screen.getByText('Description is required')).toBeInTheDocument()
    expect(onSave).not.toHaveBeenCalled()
  })

  it('sends the typed values to onSave when the form is valid', async () => {
    const onSave = vi.fn().mockResolvedValue()
    render(<ItemForm fields={fields} submitLabel="Add" onSave={onSave} onCancel={vi.fn()} />)

    await userEvent.type(screen.getByLabelText('Title'), 'Fridge Rescue')
    await userEvent.type(screen.getByLabelText('Description'), 'Stop wasting food')
    await userEvent.click(screen.getByRole('button', { name: 'Add' }))

    expect(onSave).toHaveBeenCalledWith({
      title: 'Fridge Rescue',
      description: 'Stop wasting food',
      completion: '',
    })
  })

  it('fills the inputs when editing an existing item (date cut to YYYY-MM-DD)', () => {
    const initial = { title: 'Columbus Bakery', description: 'Bakery site', completion: '2026-03-01T00:00:00.000Z' }
    render(<ItemForm fields={fields} initial={initial} submitLabel="Save" onSave={vi.fn()} onCancel={vi.fn()} />)

    expect(screen.getByLabelText('Title')).toHaveValue('Columbus Bakery')
    expect(screen.getByLabelText('Completion date')).toHaveValue('2026-03-01')
  })

  it('calls onCancel when Cancel is clicked', async () => {
    const onCancel = vi.fn()
    render(<ItemForm fields={fields} submitLabel="Add" onSave={vi.fn()} onCancel={onCancel} />)

    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onCancel).toHaveBeenCalledTimes(1)
  })
})
