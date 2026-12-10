import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.jsx'

export default function Signin() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const { signin } = useAuth()
  const navigate = useNavigate()

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function validate() {
    const errs = {}
    if (!form.email) errs.email = 'Email is required'
    else if (!/.+@.+\..+/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.password) errs.password = 'Password is required'
    return errs
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    try {
      setServerError('')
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
          <p className="file-label">FILE 06 / ACCESS PASS</p>
          <h1 className="script-title">Sign in</h1>
          <form className="letter-form" onSubmit={handleSubmit} noValidate>
            {serverError && <p className="form-error">{serverError}</p>}
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={handleChange} />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </label>
            <label>
              Password
              <input type="password" name="password" value={form.password} onChange={handleChange} />
              {errors.password && <span className="field-error">{errors.password}</span>}
            </label>
            <button type="submit" className="btn btn-dark">
              Sign In
            </button>
            <p>
              No account yet? <Link to="/signup">Sign up</Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
