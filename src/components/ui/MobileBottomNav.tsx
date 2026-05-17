'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Dumbbell, BarChart2, MessageSquare, Users, LogOut, Bell, Camera, History } from 'lucide-react';
import styles from './MobileBottomNav.module.css';

export function MobileBottomNav({ role, onLogout, unreadCount = 0 }: { role: 'trainer' | 'student' | null, onLogout: () => void, unreadCount?: number }) {
  const pathname = usePathname();

  const navItems = role === 'student' ? [
    { label: 'Treinos', icon: <Dumbbell size={20} />, href: '/dashboard/student' },
    { label: 'Histórico', icon: <History size={20} />, href: '/dashboard/student/history' },
    { label: 'Evolução', icon: <BarChart2 size={20} />, href: '/dashboard/student/assessments' },
    { label: 'Fotos', icon: <Camera size={20} />, href: '/dashboard/student/photos' },
    { label: 'Chat', icon: <MessageSquare size={20} />, href: '/dashboard/student/chat' },
  ] : role === 'trainer' ? [
    { label: 'Alunos', icon: <Users size={20} />, href: '/dashboard/trainer' },
    { label: 'Templates', icon: <Dumbbell size={20} />, href: '/dashboard/trainer/templates' },
  ] : [];

  return (
    <nav className={styles.mobileNav}>
      {navItems.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
        return (
          <Link key={item.label} href={item.href} className={`${styles.navItem} ${isActive ? styles.active : ''}`}>
            {item.icon}
            <span className={styles.label}>{item.label}</span>
          </Link>
        );
      })}
      <Link href={role === 'student' ? '/dashboard/student/notifications' : role === 'trainer' ? '/dashboard/trainer/notifications' : '/dashboard'} className={`${styles.navItem} ${pathname.includes('/notifications') ? styles.active : ''}`} style={{ position: 'relative' }}>
        <Bell size={20} />
        <span className={styles.label}>Alertas</span>
        {unreadCount > 0 && (
          <span style={{
            position: 'absolute',
            top: '4px',
            right: '8px',
            background: '#39FF14',
            color: '#000',
            borderRadius: '50%',
            width: '14px',
            height: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.5rem',
            fontWeight: 'bold',
          }}>
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </Link>
      <button onClick={onLogout} className={styles.navItem}>
        <LogOut size={20} />
        <span className={styles.label}>Sair</span>
      </button>
    </nav>
  );
}
