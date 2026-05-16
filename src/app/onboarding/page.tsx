'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import styles from './onboarding.module.css'

/**
 * The onboarding page for role selection and profile setup.
 * @return The rendered onboarding page.
 */
export default function OnboardingPage() {
  const [fullName, setFullName] = useState('')
  const [role, setRole] = useState<'trainer' | 'student' | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName || !role) {
      setError('Please provide your name and select a role.')
      return
    }

    setLoading(true)
    setError('')

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      setError('No user session found. Please log in again.')
      setLoading(false)
      return
    }

    const { error: upsertError } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        full_name: fullName,
        role,
        updated_at: new Date().toISOString(),
      })

    if (upsertError) {
      setError(upsertError.message)
      setLoading(false)
    } else {
      router.push(`/dashboard/${role}`)
    }
  }

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>WHO ARE YOU?</h1>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <label className={styles.label}>FULL NAME</label>
          <input
            type="text"
            placeholder="YOUR NAME"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={styles.input}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>SELECT YOUR PATH</label>
          <div className={styles.roles}>
            <div
              className={`${styles.roleCard} ${role === 'trainer' ? styles.roleCardSelected : ''}`}
              onClick={() => setRole('trainer')}
            >
              <h3>TRAINER</h3>
              <p>Create workouts & manage students.</p>
            </div>
            <div
              className={`${styles.roleCard} ${role === 'student' ? styles.roleCardSelected : ''}`}
              onClick={() => setRole('student')}
            >
              <h3>STUDENT</h3>
              <p>Execute plans & track results.</p>
            </div>
          </div>
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <button type="submit" disabled={loading} className={styles.button}>
          {loading ? 'SAVING...' : 'FINISH SETUP'}
        </button>
      </form>
    </main>
  )
}
