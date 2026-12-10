import { useState } from 'react'

// Reusable add/edit form for the admin.
// fields = [{ name, label, type, required }]
export default function ItemForm({ fields, initial, onSave, onCancel, submitLabel }) {
  const [form, setForm] = useState(() => {
    const start = {}
    for (const f of fields) {
      let value = initial?.[f.name] ?? ''
      // <input type="date"> needs YYYY-MM-DD
      if (f.type === 'date' && value) value = String(value).slice(0, 10)
      start[f.name] = value
    }
    return start
  })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = {}
    for (const f of fields) {
      if (f.required && !String(form[f.name]).trim()) errs[f.name] = `${f.label} is required`
    }
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    try {
      setServerError('')
      await onSave(form)
    } catch (err) {
      setServerError(err.message)
    }
  }

  return (
    <form className="contact-form item-form" onSubmit={handleSubmit} noValidate>
      {serverError && <p className="form-error">{serverError}</p>}
      {fields.map((f) => (
        <label key={f.name}>
          {f.label}
          {f.type === 'textarea' ? (
            <textarea name={f.name} rows="4" value={form[f.name]} onChange={handleChange} />
          ) : (
            <input type={f.type || 'text'} name={f.name} value={form[f.name]} onChange={handleChange} />
          )}
          {errors[f.name] && <span className="field-error">{errors[f.name]}</span>}
        </label>
      ))}
      <div className="form-actions">
        <button type="submit" className="btn">{submitLabel}</button>
        <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}