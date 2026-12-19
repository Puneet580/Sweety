import { Link, useNavigate } from 'react-router'
import { useState } from 'react'
import { signupUser } from '../services/auth.service'

function Signup() {

  const navigate = useNavigate()

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    setError('')

    const formData = new FormData(event.currentTarget)

    const name = formData.get('name')
    const email = formData.get('email')
    const password = formData.get('password')
    const confirmPassword = formData.get('confirmPassword')

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    try {
      setLoading(true)

      await signupUser({
        name,
        email,
        password
      })

      navigate('/login', {
        replace: true,
        state: {
          message: 'Account created successfully. Please log in.'
        }
      })

    } catch (error) {
      setError(error.message)

    } finally {
      setLoading(false)
    }
  }

  const inputStyle =
    'w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-teal-500'

  const labelStyle =
    'block text-sm font-medium text-slate-700 mb-2'

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-teal-50 flex items-center justify-center p-6">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-slate-900 text-center">
          Create Account
        </h1>

        <p className="text-slate-500 text-center mt-2 mb-8">
          Start your journey towards better health
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label htmlFor="name" className={labelStyle}>
              Full Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              className={inputStyle}
              maxLength={100}
              required
            />
          </div>

          <div>
            <label htmlFor="email" className={labelStyle}>
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              placeholder="you@example.com"
              className={inputStyle}
              maxLength={255}
              required
            />
          </div>

          <div>
            <label htmlFor="password" className={labelStyle}>
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="Create a password"
              className={inputStyle}
              minLength={8}
              required
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className={labelStyle}>
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              placeholder="Re-enter your password"
              className={inputStyle}
              minLength={8}
              required
            />
          </div>

          {error && (
            <div
              role="alert"
              className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg p-3"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-teal-600 font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Signup