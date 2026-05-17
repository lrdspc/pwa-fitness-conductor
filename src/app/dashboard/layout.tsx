'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient, getUserProfile } from '@/lib/supabase/supabase';
import { getUnreadCount } from '@/app/actions/notification-actions';
import styles from './dashboard.module.css';
import { MobileBottomNav } from '@/components/ui/MobileBottomNav';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<'trainer' | 'student' | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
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

      const count = await getUnreadCount();
      setUnreadCount(count);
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
              <li><Link href="/dashboard/student/history">HISTÓRICO</Link></li>
              <li><Link href="/dashboard/student/assessments">EVOLUÇÃO</Link></li>
              <li><Link href="/dashboard/student/photos">FOTOS</Link></li>
              <li><Link href="/dashboard/student/chat">CHAT</Link></li>
              <li>
                <Link href="/dashboard/student/notifications" style={{ position: 'relative' }}>
                  NOTIFICAÇÕES
                  {unreadCount > 0 && (
                    <span style={{
                      position: 'absolute',
                      top: '-8px',
                      right: '-12px',
                      background: '#39FF14',
                      color: '#000',
                      borderRadius: '50%',
                      width: '18px',
                      height: '18px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.625rem',
                      fontWeight: 'bold',
                    }}>
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </Link>
              </li>
            </>
          )}
          {userRole === 'trainer' && (
            <>
              <li><Link href="/dashboard/trainer">ALUNOS</Link></li>
              <li><Link href="/dashboard/trainer/templates">TEMPLATES</Link></li>
              <li>
                <Link href="/dashboard/trainer/notifications" style={{ position: 'relative' }}>
                  NOTIFICAÇÕES
                  {unreadCount > 0 && (
                    <span style={{
                      position: 'absolute',
                      top: '-8px',
                      right: '-12px',
                      background: '#39FF14',
                      color: '#000',
                      borderRadius: '50%',
                      width: '18px',
                      height: '18px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.625rem',
                      fontWeight: 'bold',
                    }}>
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </Link>
              </li>
            </>
          )}
          <li><button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'inherit', font: 'inherit', cursor: 'pointer', padding: 0 }}>SAIR</button></li>
        </ul>
      </nav>

      <main className={styles.main}>
        {children}
      </main>

      <MobileBottomNav role={userRole} onLogout={handleLogout} unreadCount={unreadCount} />
    </div>
  );
}
