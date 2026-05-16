'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient, getUserProfile } from '@/lib/supabase'
import styles from './dashboard.module.css'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        router.push('/login')
        return
      }

      const profile = await getUserProfile()
      if (!profile) {
        router.push('/onboarding')
        return
      }
      
      setLoading(false)
    }

    checkUser()
  }, [router, supabase])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (loading) {
    return (
      <div className={styles.loading}>
        <h1>LOADING...</h1>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <div className={styles.logo}>PWA TRAINER</div>
        <ul className={styles.navLinks}>
          <li>HOME</li>
          <li>WORKOUTS</li>
          <li>PROFILE</li>
          <li onClick={handleLogout}>LOGOUT</li>
        </ul>
      </nav>
      <main className={styles.main}>
        {children}
      </main>
    </div>
  )
}
