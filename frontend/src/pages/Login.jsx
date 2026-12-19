import { Link, useNavigate, useLocation } from 'react-router'
import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'

function Login() {

  const navigate = useNavigate()
  const location = useLocation()

  const { login } = useAuth()

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    setError('')

    const formData = new FormData(event.currentTarget)

    const email = formData.get('email')
    const password = formData.get('password')

    try {
      setLoading(true)

      await login({
        email,
        password
      })

      navigate('/dashboard', { replace: true })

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
          Welcome Back
        </h1>

        <p className="text-slate-500 text-center mt-2 mb-8">
          Sign in to continue your health journey
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          {location.state?.message && !error && (
            <div
              role="status"
              className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg p-3"
            >
              {location.state.message}
            </div>
          )}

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
              autoComplete="current-password"
              placeholder="Enter your password"
              className={inputStyle}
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
            {loading ? 'Signing In...' : 'Sign In'}
          </button>

        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Don't have an account?{' '}
          <Link
            to="/signup"
            className="text-teal-600 font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Login