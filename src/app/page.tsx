'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase'
import styles from './page.module.css'

/**
 * The student login page (Home page).
 * @return The rendered student login page.
 */
export default function Home() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const supabase = createClient()

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setError('')

    const { error: signInError } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: false, // Students cannot self-register
      },
    })

    if (signInError) {
      setError(signInError.message)
    } else {
      setMessage('If an account exists, a magic link has been sent to your email.')
    }
    setLoading(false)
  }

  return (
    <main className={styles.main}>
      <div className={styles.loginContainer}>
        <h1 className={styles.title}>STUDENT ACCESS</h1>
        <p className={styles.subtitle}>Enter your email to receive a login link.</p>
        
        <form onSubmit={handleSignIn} className={styles.form}>
          <input
            type="email"
            placeholder="YOUR EMAIL"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.input}
            required
          />
          <button type="submit" disabled={loading} className={styles.button}>
            {loading ? 'SENDING...' : 'SEND MAGIC LINK'}
          </button>
        </form>

        {message && <p className={styles.successMessage}>{message}</p>}
        {error && <p className={styles.errorMessage}>{error}</p>}
      </div>

      <footer className={styles.footer}>
        <Link href="/login" className={styles.trainerLink}>
          TRAINER PORTAL
        </Link>
      </footer>
    </main>
  )
}
