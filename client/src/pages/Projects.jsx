import { useEffect, useState } from 'react'
import * as api from '../api.js'
import { useAuth } from '../auth/AuthContext.jsx'
import ItemForm from '../components/ItemForm.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { projectImage, folderColors } from '../projectImages.js'

const fields = [
  { name: 'title', label: 'Title', required: true },
  { name: 'description', label: 'Description (your role and the outcome)', type: 'textarea', required: true },
  { name: 'image', label: 'Image URL (optional)', type: 'url' },
  { name: 'link', label: 'Link (live site or GitHub)', type: 'url' },
  { name: 'completion', label: 'Completion date', type: 'date' },
]

function formatDate(value) {
  if (!value) return null
  return new Date(value).toLocaleDateString('en-CA', { year: 'numeric', month: 'short', timeZone: 'UTC' })
}

export default function Projects() {
  const { token, isAdmin } = useAuth()
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null) // null, 'new', or the project being edited
  const [error, setError] = useState('')

  async function load() {
    try {
      setProjects(await api.list('projects'))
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
    if (editing === 'new') await api.create('projects', form, token)
    else await api.update('projects', editing._id, form, token)
    setEditing(null)
    load()
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this project?')) return
    try {
      await api.remove('projects', id, token)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="desk-band">
      <div className="page">
        <PageHeader file="02" title="All projects" light>
          {isAdmin && editing === null && (
            <button className="btn btn-paper" onClick={() => setEditing('new')}>+ Add project</button>
          )}
        </PageHeader>

        {error && <p className="form-error">{error}</p>}

        {editing === 'new' && (
          <div className="paper-card admin-panel">
            <h3>New project</h3>
            <ItemForm fields={fields} submitLabel="Add" onSave={handleSave} onCancel={() => setEditing(null)} />
          </div>
        )}

        {loading && <p className="lead on-desk">Opening the drawer…</p>}
        {!loading && projects.length === 0 && <p className="lead on-desk">No projects yet.</p>}

        <div className="folder-grid">
          {projects.map((p, i) => {
            const color = folderColors[i % folderColors.length]
            const src = projectImage(p)
            return (
              <article key={p._id} className="folder" style={{ '--folder': color }}>
                <div className="folder-tab" aria-hidden="true" />
                <div className="folder-body">
                  {editing?._id === p._id ? (
                    <ItemForm
                      fields={fields}
                      initial={p}
                      submitLabel="Save"
                      onSave={handleSave}
                      onCancel={() => setEditing(null)}
                    />
                  ) : (
                    <>
                      <p className="folder-file">
                        project_{String(i + 1).padStart(2, '0')}
                        {formatDate(p.completion) && <span> · {formatDate(p.completion)}</span>}
                      </p>
                      <div className="folder-photo">
                        {src ? (
                          <img src={src} alt={`Screenshot of ${p.title}`} loading="lazy" width="400" height="300" />
                        ) : (
                          <span>{p.title}</span>
                        )}
                      </div>
                      <h3>{p.title}</h3>
                      <p>{p.description}</p>
                      {p.link && (
                        <a href={p.link} className="card-link" target="_blank" rel="noreferrer">
                          View project →
                        </a>
                      )}
                      {isAdmin && (
                        <div className="admin-actions">
                          <button className="btn btn-small btn-outline" onClick={() => setEditing(p)}>Edit</button>
                          <button className="btn btn-small btn-danger" onClick={() => handleDelete(p._id)}>Delete</button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
