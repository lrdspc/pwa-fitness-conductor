'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient, getUserProfile } from '@/lib/supabase/supabase';
import styles from './dashboard.module.css';
import { MobileBottomNav } from '@/components/ui/MobileBottomNav';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<'trainer' | 'student' | null>(null);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/login');
        return;
      }

      const profile = await getUserProfile();
      if (!profile) {
        router.push('/onboarding');
        return;
      }

      setUserRole(profile.role);
      setLoading(false);
    };

    checkUser();
  }, [router, supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <h1>CARREGANDO...</h1>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <div className={styles.logo}>PWA TREINADOR</div>
        <ul className={styles.navLinks}>
          <li><Link href="/dashboard">INÍCIO</Link></li>
          {userRole === 'student' && (
            <>
              <li><Link href="/dashboard/student">MEUS TREINOS</Link></li>
              <li><Link href="/dashboard/student/assessments">EVOLUÇÃO</Link></li>
              <li><Link href="/dashboard/student/chat">CHAT</Link></li>
            </>
          )}
          {userRole === 'trainer' && (
            <>
              <li><Link href="/dashboard/trainer">ALUNOS</Link></li>
            </>
          )}
          <li><button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'inherit', font: 'inherit', cursor: 'pointer', padding: 0 }}>SAIR</button></li>
        </ul>
      </nav>

      <main className={styles.main}>
        {children}
      </main>

      <MobileBottomNav role={userRole} onLogout={handleLogout} />
    </div>
  );
}