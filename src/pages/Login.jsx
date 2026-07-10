import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiArrowLeft, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import Logo from '../components/Logo'
import '../styles/Login.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')
    
    if (!email.trim() || !password) {
      setError('Please fill in all fields.')
      return
    }

    setLoading(true)
    
    // Simulate API request
    setTimeout(() => {
      setLoading(false)
      setError('Invalid credentials. Please contact your organization administrator.')
    }, 1200)
  }

  return (
    <main className="login-page-sec">
      <div className="login-bg-glow"></div>
      
      <div className="login-card-container">
        
        {/* Card Header Logo */}
        <div className="login-logo-header">
          <Link to="/">
            <img src="/Elento_logo.png" alt="Elento" style={{ height: '46px', display: 'block', filter: 'brightness(0)' }} />
          </Link>
        </div>

        {/* Card Body */}
        <div className="login-card-body">
          <h2>Sign in to your account</h2>
          <p className="login-card-subtitle">
            Enter your corporate credentials to access the console.
          </p>

          {error && <div className="login-error-alert">{error}</div>}

          <form onSubmit={handleLogin} className="login-form-fields">
            {/* Email field */}
            <div className="login-field-group">
              <label htmlFor="email">Work Email</label>
              <div className="login-input-icon-wrapper">
                <FiMail className="login-input-icon" />
                <input
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Password field */}
            <div className="login-field-group">
              <div className="login-pass-header">
                <label htmlFor="password">Password</label>
                <a href="#forgot" className="forgot-pass-link" onClick={() => setError('Password reset instructions have been disabled for security. Please contact IT support.')}>
                  Forgot password?
                </a>
              </div>
              <div className="login-input-icon-wrapper">
                <FiLock className="login-input-icon" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                />
                <button
                  type="button"
                  className="login-eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex="-1"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="login-options-row">
              <label className="remember-me-checkbox">
                <input type="checkbox" />
                <span>Remember this device</span>
              </label>
            </div>

            {/* Submit Button */}
            <button type="submit" className="login-btn-submit" disabled={loading}>
              {loading ? 'Verifying...' : 'Sign In'}
            </button>
          </form>

          {/* Social Sign-in section */}
          <div className="login-social-divider">
            <span>Or continue with single sign-on</span>
          </div>

          <div className="login-social-row">
            <button className="login-social-btn" onClick={() => setError('Google Workspace login is only available for configured domains.')}>
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg"
                alt="Google SSO"
              />
              <span>Google</span>
            </button>
            <button className="login-social-btn" onClick={() => setError('Microsoft Azure Active Directory login has been restricted for your region.')}>
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg"
                alt="Microsoft SSO"
              />
              <span>Microsoft</span>
            </button>
          </div>

        </div>

        {/* Card Footer */}
        <div className="login-card-footer">
          <p className="login-help-text">
            Security Notice: By logging in, you agree to our <Link to="/privacy">Privacy Policy</Link> and <Link to="/terms">Terms of Service</Link>.
          </p>
        </div>

      </div>
    </main>
  )
}
