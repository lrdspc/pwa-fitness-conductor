'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient, getUserProfile } from '@/lib/supabase/supabase';
import styles from './page.module.css';

export default function Home() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    if (window.location.hash.includes('error=')) {
      setError('Link expirado ou inválido.');
      window.location.hash = '';
    }
  }, []);

  const handleRedirect = async () => {
    const profile = await getUserProfile();
    if (profile?.role === 'student') {
      router.push('/dashboard/student');
    } else if (profile?.role === 'trainer') {
      router.push('/dashboard/trainer');
    } else {
      router.push('/onboarding');
    }
  };

  const doLogin = async (emailVal: string, passwordVal: string) => {
    setLoading(true);
    setMessage('');
    setError('');
    const { error: signInError } = await supabase.auth.signInWithPassword({ email: emailVal, password: passwordVal });
    if (signInError) {
      setError(signInError.message);
      setLoading(false);
    } else {
      setMessage('Login efetuado! Redirecionando...');
      await handleRedirect();
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    await doLogin(email, password);
  };

  return (
    <main className={styles.main}>
      <div className={styles.loginContainer}>
        <h1 className={styles.title}>ACESSO DO ALUNO</h1>
        <p className={styles.subtitle}>Entre com seu email e senha.</p>

        <form onSubmit={handleSignIn} className={styles.form}>
          <input
            type="email"
            placeholder="SEU E-MAIL"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.input}
            required
          />
          <input
            type="password"
            placeholder="SENHA"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={styles.input}
            required
          />
          <button type="submit" disabled={loading} className={styles.button}>
            {loading ? 'ENTRANDO...' : 'ENTRAR'}
          </button>
        </form>

        {message && <p className={styles.successMessage}>{message}</p>}
        {error && <p className={styles.errorMessage}>{error}</p>}

        {process.env.NODE_ENV !== 'production' && process.env.NEXT_PUBLIC_DEV_LOGIN_EMAIL && process.env.NEXT_PUBLIC_DEV_LOGIN_PASSWORD && (
          <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #333' }}>
            <p style={{ fontSize: '0.75rem', opacity: 0.4, marginBottom: '0.5rem' }}>DEV</p>
            <button
              type="button"
              onClick={() => doLogin(process.env.NEXT_PUBLIC_DEV_LOGIN_EMAIL!, process.env.NEXT_PUBLIC_DEV_LOGIN_PASSWORD!)}
              disabled={loading}
              style={{ width: '100%', padding: '0.6rem', border: '1px solid #39FF14', borderRadius: '4px', background: '#111', color: '#39FF14', cursor: 'pointer', fontSize: '0.85rem' }}
            >
              {loading ? 'ENTRANDO...' : '⚡ LOGIN RÁPIDO - ALUNO'}
            </button>
          </div>
        )}
      </div>

      <footer className={styles.footer}>
        <Link href="/login" className={styles.trainerLink}>
          PORTAL DO TREINADOR
        </Link>
      </footer>
    </main>
  );
}