import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signup } from '../api.js'
import { useAuth } from '../auth/AuthContext.jsx'

const initialForm = { name: '', email: '', password: '', confirm: '' }

export default function Signup() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const { signin } = useAuth()
  const navigate = useNavigate()

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function validate() {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email) errs.email = 'Email is required'
    else if (!/.+@.+\..+/.test(form.email)) errs.email = 'Enter a valid email'
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters'
    if (form.confirm !== form.password) errs.confirm = 'Passwords do not match'
    return errs
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    try {
      setServerError('')
      await signup({ name: form.name, email: form.email, password: form.password })
      // sign the new user in right away
      await signin(form.email, form.password)
      navigate('/')
    } catch (err) {
      setServerError(err.message)
    }
  }

  return (
    <section className="desk-band">
      <div className="page auth-page">
        <div className="access-pass">
          <span className="tape" aria-hidden="true" />
          <p className="file-label">FILE 07 / ACCESS PASS</p>
          <h1 className="script-title">Sign up</h1>
          <form className="letter-form" onSubmit={handleSubmit} noValidate>
            {serverError && <p className="form-error">{serverError}</p>}
            <label>
              Name
              <input type="text" name="name" value={form.name} onChange={handleChange} />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={handleChange} />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </label>
            <div className="form-row">
              <label>
                Password
                <input type="password" name="password" value={form.password} onChange={handleChange} />
                {errors.password && <span className="field-error">{errors.password}</span>}
              </label>
              <label>
                Confirm password
                <input type="password" name="confirm" value={form.confirm} onChange={handleChange} />
                {errors.confirm && <span className="field-error">{errors.confirm}</span>}
              </label>
            </div>
            <button type="submit" className="btn btn-dark">
              Create account
            </button>
            <p>
              Already have an account? <Link to="/signin">Sign in</Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
