'use client';

import { useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/supabase';
import styles from './page.module.css';

/**
 * The student login page (Home page).
 * @return The rendered student login page.
 */
export default function Home() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const supabase = createClient();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    const { error: signInError } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: false, // Students cannot self-register
      },
    });

    if (signInError) {
      setError(signInError.message);
    } else {
      setMessage('Se houver uma conta, um link mágico foi enviado para o seu e-mail.');
    }
    setLoading(false);
  };

  return (
    <main className={styles.main}>
      <div className={styles.loginContainer}>
        <h1 className={styles.title}>ACESSO DO ALUNO</h1>
        <p className={styles.subtitle}>Digite seu e-mail para receber o link de acesso.</p>
        
        <form onSubmit={handleSignIn} className={styles.form}>
          <input
            type="email"
            placeholder="SEU E-MAIL"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.input}
            required
          />
          <button type="submit" disabled={loading} className={styles.button}>
            {loading ? 'ENVIANDO...' : 'ENVIAR LINK MÁGICO'}
          </button>
        </form>

        {message && <p className={styles.successMessage}>{message}</p>}
        {error && <p className={styles.errorMessage}>{error}</p>}
      </div>

      <footer className={styles.footer}>
        <Link href="/login" className={styles.trainerLink}>
          PORTAL DO TREINADOR
        </Link>
      </footer>
    </main>
  );
}
