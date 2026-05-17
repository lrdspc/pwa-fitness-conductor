'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient, getUserProfile } from '@/lib/supabase/supabase'
import styles from './login.module.css'

/**
 * The Trainer Portal login page.
 * @return The rendered trainer login page.
 */
export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const router = useRouter()
  const supabase = createClient()

  const handleRedirect = async () => {
    const profile = await getUserProfile()
    if (!profile) {
      router.push('/onboarding')
    } else {
      router.push(`/dashboard/${profile.role}`)
    }
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setMessage(error.message)
      setLoading(false)
    } else {
      setMessage('Login efetuado! Redirecionando...')
      await handleRedirect()
    }
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) {
      setMessage(error.message)
    } else {
      setMessage('Verifique seu e-mail para confirmação!')
    }
    setLoading(false)
  }

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>PORTAL DO TREINADOR</h1>
      <p style={{marginBottom: '2rem', fontWeight: 'bold'}}>Gerencie seu negócio e seus alunos.</p>
      <form className={styles.form}>
        <input
          type="email"
          placeholder="E-MAIL"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={styles.input}
        />
        <input
          type="password"
          placeholder="SENHA"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={styles.input}
        />
        <div className={styles.actions}>
          <button onClick={handleSignIn} disabled={loading} className={styles.button}>
            {loading ? '...' : 'ENTRAR'}
          </button>
          <button onClick={handleSignUp} disabled={loading} className={styles.buttonSecondary}>
            {loading ? '...' : 'CADASTRAR'}
          </button>
        </div>
        {message && <p className={styles.message}>{message}</p>}
      </form>
      
      <div style={{marginTop: '3rem', textAlign: 'center'}}>
        <Link href="/" style={{color: 'var(--border)', fontWeight: 'bold', textDecoration: 'none', borderBottom: '2px solid transparent'}}>
          É ALUNO? CLIQUE AQUI
        </Link>
      </div>
    </main>
  )
}
