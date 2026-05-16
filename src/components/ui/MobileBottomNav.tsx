'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Dumbbell, BarChart2, MessageSquare, Users, LogOut } from 'lucide-react';
import styles from './MobileBottomNav.module.css';

export function MobileBottomNav({ role, onLogout }: { role: 'trainer' | 'student' | null, onLogout: () => void }) {
  const pathname = usePathname();

  const navItems = role === 'student' ? [
    { label: 'Início', icon: <Home size={24} />, href: '/dashboard/student' },
    { label: 'Treinos', icon: <Dumbbell size={24} />, href: '/dashboard/student' }, // Link to dashboard which lists workouts
    { label: 'Evolução', icon: <BarChart2 size={24} />, href: '/dashboard/student/assessments' },
    { label: 'Chat', icon: <MessageSquare size={24} />, href: '/dashboard/student/chat' },
  ] : role === 'trainer' ? [
    { label: 'Alunos', icon: <Users size={24} />, href: '/dashboard/trainer' },
    { label: 'Chat', icon: <MessageSquare size={24} />, href: '/dashboard/trainer' }, // Trainers chat from student detail, but placeholder link
  ] : [];

  return (
    <nav className={styles.mobileNav}>
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link key={item.label} href={item.href} className={`${styles.navItem} ${isActive ? styles.active : ''}`}>
            {item.icon}
            <span className={styles.label}>{item.label}</span>
          </Link>
        );
      })}
      <button onClick={onLogout} className={styles.navItem}>
        <LogOut size={24} />
        <span className={styles.label}>Sair</span>
      </button>
    </nav>
  );
}
