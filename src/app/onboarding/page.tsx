'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/supabase';
import styles from './onboarding.module.css';

/**
 * The onboarding page for trainer profile setup.
 * @return The rendered onboarding page.
 */
export default function OnboardingPage() {
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName) {
      setError('Por favor, informe seu nome.')
      return
    }

    setLoading(true)
    setError('')

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      setError('Sessão não encontrada. Por favor, faça login novamente.')
      setLoading(false)
      return
    }

    const { error: upsertError } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        full_name: fullName,
        role: 'trainer', // Only trainers use this flow now
        updated_at: new Date().toISOString(),
      })

    if (upsertError) {
      setError(upsertError.message)
      setLoading(false)
    } else {
      router.push('/dashboard/trainer')
    }
  }

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>CONFIGURAÇÃO DO TREINADOR</h1>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <label className={styles.label}>NOME COMPLETO</label>
          <input
            type="text"
            placeholder="SEU NOME"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={styles.input}
            required
          />
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <button type="submit" disabled={loading} className={styles.button}>
          {loading ? 'SALVANDO...' : 'CONCLUIR CONFIGURAÇÃO'}
        </button>
      </form>
    </main>
  )
}
