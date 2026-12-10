// One place for every call from React to the Express backend.
// In development Vite forwards /api and /auth to http://localhost:3000 (see vite.config.js),
// so API_BASE stays empty. When the site is deployed, set VITE_API_URL to the backend's
// address (for example https://lorena-portfolio-api.onrender.com) and every call goes there.
const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

async function request(url, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(API_BASE + url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`)
  return data
}

// Auth
export const signin = (credentials) =>
  request('/auth/signin', { method: 'POST', body: credentials })
export const signout = () => request('/auth/signout')
export const signup = (user) =>
  request('/api/users', { method: 'POST', body: user })

// CRUD helpers for contacts, projects and qualifications
// resource is 'contacts', 'projects' or 'qualifications'
export const list = (resource, token) => request(`/api/${resource}`, { token })
export const create = (resource, item, token) =>
  request(`/api/${resource}`, { method: 'POST', body: item, token })
export const update = (resource, id, item, token) =>
  request(`/api/${resource}/${id}`, { method: 'PUT', body: item, token })
export const remove = (resource, id, token) =>
  request(`/api/${resource}/${id}`, { method: 'DELETE', token })
