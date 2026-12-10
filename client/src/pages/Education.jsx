import { useEffect, useState } from 'react'
import * as api from '../api.js'
import { useAuth } from '../auth/AuthContext.jsx'
import ItemForm from '../components/ItemForm.jsx'
import PageHeader from '../components/PageHeader.jsx'

const fields = [
  { name: 'title', label: 'Program / qualification', required: true },
  { name: 'institution', label: 'Institution', required: true },
  { name: 'completion', label: 'Completion date', type: 'date' },
  { name: 'description', label: 'Description', type: 'textarea' },
]

function formatDate(value) {
  if (!value) return 'In progress'
  return new Date(value).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', timeZone: 'UTC' })
}

// Education shown as an old-school report card
export default function Education() {
  const { token, isAdmin } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null) // null, 'new', or the item being edited
  const [error, setError] = useState('')

  async function load() {
    try {
      setItems(await api.list('qualifications'))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function handleSave(form) {
    if (editing === 'new') await api.create('qualifications', form, token)
    else await api.update('qualifications', editing._id, form, token)
    setEditing(null)
    load()
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this education entry?')) return
    try {
      await api.remove('qualifications', id, token)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="page">
      <PageHeader file="03" title="Education">
        {isAdmin && editing === null && (
          <button className="btn" onClick={() => setEditing('new')}>+ Add education</button>
        )}
      </PageHeader>

      {error && <p className="form-error">{error}</p>}

      {editing === 'new' && (
        <div className="paper-card admin-panel">
          <h3>New education</h3>
          <ItemForm fields={fields} submitLabel="Add" onSave={handleSave} onCancel={() => setEditing(null)} />
        </div>
      )}

      <div className="report-card">
        <div className="report-head">
          <span>RECORD OF STUDIES</span>
          <span>LORENA</span>
        </div>

        {loading && <p className="report-row">Opening the record…</p>}
        {!loading && items.length === 0 && <p className="report-row">No education entries yet.</p>}

        {items.map((e) => (
          <div key={e._id} className="report-row">
            {editing?._id === e._id ? (
              <ItemForm
                fields={fields}
                initial={e}
                submitLabel="Save"
                onSave={handleSave}
                onCancel={() => setEditing(null)}
              />
            ) : (
              <>
                <div className="report-meta">
                  <span className="field-label">{e.institution || 'INSTITUTION'}</span>
                  <span className="period">{formatDate(e.completion)}</span>
                </div>
                <h3 className="handwritten">{e.title}</h3>
                {e.description && <p>{e.description}</p>}
                {isAdmin && (
                  <div className="admin-actions">
                    <button className="btn btn-small btn-outline" onClick={() => setEditing(e)}>Edit</button>
                    <button className="btn btn-small btn-danger" onClick={() => handleDelete(e._id)}>Delete</button>
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
