import { createServerClient } from '@/lib/supabase/supabase-server';
import { getUserNotifications, getUnreadCount } from '@/app/actions/notification-actions';
import Link from 'next/link';
import { redirect } from 'next/navigation';

const typeIcons: Record<string, string> = {
  new_workout: '🏋️',
  workout_completed: '✅',
  workout_abandoned: '❌',
  new_message: '💬',
  new_assessment: '📊',
};

export default async function StudentNotificationsPage() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const notifications = await getUserNotifications();
  const unreadCount = await getUnreadCount();

  return (
    <div className="brutalist-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', margin: 0 }}>NOTIFICAÇÕES</h1>
        {unreadCount > 0 && (
          <span style={{
            background: '#39FF14',
            color: '#000',
            padding: '0.25rem 0.75rem',
            fontWeight: 'bold',
            border: '2px solid #000',
          }}>
            {unreadCount} NÃO LIDA{unreadCount > 1 ? 'S' : ''}
          </span>
        )}
      </div>

      {notifications && notifications.length > 0 ? (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className="card"
              style={{
                background: notif.is_read ? '#fff' : '#f0fff0',
                borderLeft: notif.is_read ? '3px solid #ccc' : '6px solid #39FF14',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '1.25rem' }}>{typeIcons[notif.type] || '📢'}</span>
                    <h3 style={{ fontSize: '1rem', margin: 0 }}>{notif.title}</h3>
                  </div>
                  {notif.body && <p style={{ margin: '0.5rem 0', fontSize: '0.875rem' }}>{notif.body}</p>}
                  <p style={{ margin: 0, fontSize: '0.75rem', color: '#666' }}>
                    {new Date(notif.created_at).toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                {notif.link && (
                  <Link href={notif.link} style={{
                    padding: '0.5rem 1rem',
                    background: '#000',
                    color: '#fff',
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    fontSize: '0.75rem',
                    whiteSpace: 'nowrap',
                  }}>
                    ABRIR
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card">
          <p>Nenhuma notificação ainda.</p>
        </div>
      )}
    </div>
  );
}
