import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail } from 'lucide-react'

type LoginCardProps = {
  isVisible: boolean
}

function LoginCard({ isVisible }: LoginCardProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [submitState, setSubmitState] = useState<'idle' | 'loading' | 'success'>('idle')
  const successTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(successTimer.current), [])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitState !== 'idle') return
    setSubmitState('loading')
    successTimer.current = window.setTimeout(() => setSubmitState('success'), 1000)
  }

  return (
    <AnimatePresence mode="sync">
      {isVisible ? (
        <motion.div
          className="login-card"
          initial={{ opacity: 0, x: 26, y: 18, scale: 0.965, filter: 'blur(10px)' }}
          animate={{ opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0.08, x: 14, y: 8, scale: 0.985, filter: 'blur(5px)' }}
          transition={{ duration: 0.72, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="card-eyebrow"><span /> PRIVATE ACCESS</div>
          <h1>Welcome back</h1>
          <p className="card-copy">Step into the light. Your workspace is waiting.</p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <div className="input-wrap">
              <Mail size={17} aria-hidden="true" />
              <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
            </div>

            <div className="password-row">
              <label htmlFor="password">Password</label>
              <button type="button" className="forgot-button">Forgot password?</button>
            </div>
            <div className="input-wrap">
              <LockKeyhole size={17} aria-hidden="true" />
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((show) => !show)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <motion.button
              type="submit"
              className={`sign-in-button ${submitState === 'success' ? 'is-success' : ''}`}
              disabled={submitState !== 'idle'}
              whileHover={submitState === 'idle' ? { y: -2, scale: 1.01 } : undefined}
              whileTap={submitState === 'idle' ? { scale: 0.985 } : undefined}
              aria-live="polite"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={submitState}
                  className="button-state"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  {submitState === 'loading' && <><span>Opening the door...</span><LoaderCircle className="spinner" size={19} /></>}
                  {submitState === 'success' && <><span>Welcome in</span><motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}><Check size={19} strokeWidth={2.5} /></motion.span></>}
                  {submitState === 'idle' && <><span>Sign in</span><ArrowRight size={19} /></>}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <div className="divider"><span />or continue with<span /></div>

            <motion.button type="button" className="google-button" whileHover={{ y: -2 }} whileTap={{ scale: 0.985 }}>
              <span className="google-mark" aria-hidden="true">G</span>
              Continue with Google
            </motion.button>
          </form>

          <p className="signup-copy">New to Nocturne? <button type="button">Create an account</button></p>
        </motion.div>
      ) : (
        <motion.div
          key="sleeping-panel"
          className="sleeping-panel"
          initial={{ opacity: 0, x: 10, y: 5, scale: 0.99 }}
          animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          exit={{ opacity: 0, x: 10, scale: 0.985 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default LoginCard
