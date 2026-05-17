'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient, getUserProfile } from '@/lib/supabase/supabase';
import styles from './login.module.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const router = useRouter();
  const supabase = createClient();

  const handleRedirect = async () => {
    const profile = await getUserProfile();
    if (!profile) {
      router.push('/onboarding');
    } else {
      router.push(`/dashboard/${profile.role}`);
    }
  };

  const doLogin = async (emailVal: string, passwordVal: string) => {
    setLoading(true);
    setMessage('');
    const { error } = await supabase.auth.signInWithPassword({ email: emailVal, password: passwordVal });
    if (error) {
      setMessage(error.message);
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

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) {
      setMessage(error.message);
    } else {
      setMessage('Verifique seu e-mail para confirmação!');
    }
    setLoading(false);
  };

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>ACESSO</h1>
      <p style={{marginBottom: '2rem', fontWeight: 'bold'}}>Entre com seu email e senha.</p>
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

      {process.env.NODE_ENV !== 'production' && process.env.NEXT_PUBLIC_DEV_TRAINER_EMAIL && process.env.NEXT_PUBLIC_DEV_TRAINER_PASSWORD && (
        <button
          type="button"
          onClick={() => doLogin(process.env.NEXT_PUBLIC_DEV_TRAINER_EMAIL!, process.env.NEXT_PUBLIC_DEV_TRAINER_PASSWORD!)}
          disabled={loading}
          style={{ width: '100%', padding: '0.6rem', border: '1px solid #39FF14', borderRadius: '4px', background: '#111', color: '#39FF14', cursor: 'pointer', fontSize: '0.85rem', marginTop: '1rem' }}
        >
          {loading ? 'ENTRANDO...' : '⚡ LOGIN RÁPIDO - PERSONAL'}
        </button>
      )}

      <div style={{marginTop: '3rem', textAlign: 'center'}}>
        <Link href="/" style={{color: 'var(--border)', fontWeight: 'bold', textDecoration: 'none', borderBottom: '2px solid transparent'}}>
          RECEBER LINK MÁGICO
        </Link>
      </div>
    </main>
  );
}