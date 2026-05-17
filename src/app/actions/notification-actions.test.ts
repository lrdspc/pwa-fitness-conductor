import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createClient } from '@supabase/supabase-js';
import * as supabaseServer from '@/lib/supabase/supabase-server';
import webpush from 'web-push';
import * as notificationActions from './notification-actions';

const MOCK_USER_ID = '550e8400-e29b-41d4-a716-446655440000';

vi.mock('@supabase/supabase-js', () => ({
  createClient: vi.fn(),
}));

vi.mock('@/lib/supabase/supabase-server', () => ({
  createServerClient: vi.fn(),
}));

vi.mock('web-push', () => ({
  default: {
    setVapidDetails: vi.fn(),
    sendNotification: vi.fn().mockResolvedValue({}),
  }
}));

function createMockClient(overrides?: {
  selectResult?: { data: unknown; error: Error | null }
}) {
  return {
    from: vi.fn((table: string) => {
      if (table === 'push_subscriptions') {
        return {
          select: vi.fn(() => ({
            eq: vi.fn().mockResolvedValue(overrides?.selectResult ?? { data: [{ subscription_json: { endpoint: 'https://test.com' } }], error: null }),
          })),
        };
      }
      return {};
    }),
  };
}

describe('Notification Actions', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.clearAllMocks();
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  describe('sendPushNotification', () => {
    it('sends push notifications to all user subscriptions', async () => {
      process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY = 'public-key';
      process.env.VAPID_PRIVATE_KEY = 'private-key';

      const mockClient = createMockClient({
        selectResult: {
          data: [
            { subscription_json: { endpoint: 'https://test1.com' } },
            { subscription_json: { endpoint: 'https://test2.com' } },
          ],
          error: null
        }
      });
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      const payload = { title: 'Test', body: 'Test body' };

      await notificationActions.sendPushNotification(MOCK_USER_ID, payload);

      expect(supabaseServer.createServerClient).toHaveBeenCalled();
      expect(mockClient.from).toHaveBeenCalledWith('push_subscriptions');
      expect(webpush.sendNotification).toHaveBeenCalledTimes(2);
      expect(webpush.sendNotification).toHaveBeenCalledWith(
        { endpoint: 'https://test1.com' },
        JSON.stringify(payload)
      );
      expect(webpush.sendNotification).toHaveBeenCalledWith(
        { endpoint: 'https://test2.com' },
        JSON.stringify(payload)
      );
    });

    it('does nothing if web push is not configured', async () => {
      delete process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
      delete process.env.VAPID_PRIVATE_KEY;

      const originalNodeEnv = process.env.NODE_ENV;
      Object.defineProperty(process.env, 'NODE_ENV', { value: 'development', configurable: true });

      const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

      await notificationActions.sendPushNotification(MOCK_USER_ID, { title: 'Test', body: 'Test body' });

      expect(supabaseServer.createServerClient).not.toHaveBeenCalled();
      expect(webpush.sendNotification).not.toHaveBeenCalled();
      expect(consoleWarnSpy).toHaveBeenCalledWith('Web Push is not configured. Skipping notification send.');

      consoleWarnSpy.mockRestore();
      Object.defineProperty(process.env, 'NODE_ENV', { value: originalNodeEnv, configurable: true });
    });

    it('does nothing if no subscriptions are found', async () => {
      process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY = 'public-key';
      process.env.VAPID_PRIVATE_KEY = 'private-key';

      const mockClient = createMockClient({
        selectResult: { data: [], error: null }
      });
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      await notificationActions.sendPushNotification(MOCK_USER_ID, { title: 'Test', body: 'Test body' });

      expect(webpush.sendNotification).not.toHaveBeenCalled();
    });

    it('catches and logs errors if sendNotification fails', async () => {
      process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY = 'public-key';
      process.env.VAPID_PRIVATE_KEY = 'private-key';

      const mockClient = createMockClient({
        selectResult: {
          data: [{ subscription_json: { endpoint: 'https://test.com' } }],
          error: null
        }
      });
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      (webpush.sendNotification as ReturnType<typeof vi.fn>).mockRejectedValue(new Error('Push error'));

      await notificationActions.sendPushNotification(MOCK_USER_ID, { title: 'Test', body: 'Test body' });

      expect(webpush.sendNotification).toHaveBeenCalledTimes(1);
      expect(consoleErrorSpy).toHaveBeenCalledWith('Push send error:', expect.any(Error));

      consoleErrorSpy.mockRestore();
    });

    it('catches and logs errors if DB fails', async () => {
      process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY = 'public-key';
      process.env.VAPID_PRIVATE_KEY = 'private-key';

      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockRejectedValue(new Error('DB Error'));
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      await notificationActions.sendPushNotification(MOCK_USER_ID, { title: 'Test', body: 'Test body' });

      expect(consoleErrorSpy).toHaveBeenCalledWith('Failed to send push notification:', expect.any(Error));

      consoleErrorSpy.mockRestore();
    });
  });
});

  describe('saveSubscription', () => {
    it('saves a valid subscription', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_USER_ID } } }) },
        from: vi.fn(() => ({
          upsert: vi.fn().mockResolvedValue({ error: null }),
        })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      const validSubscription = {
        endpoint: 'https://test.com',
        keys: { p256dh: 'p256dh-key', auth: 'auth-key' }
      };

      const result = await notificationActions.saveSubscription(validSubscription);

      expect(result).toEqual({ success: true });
      expect(mockClient.from).toHaveBeenCalledWith('push_subscriptions');
    });

    it('returns error if user is not authorized', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      const validSubscription = {
        endpoint: 'https://test.com',
        keys: { p256dh: 'p256dh-key', auth: 'auth-key' }
      };

      const result = await notificationActions.saveSubscription(validSubscription);

      expect(result).toEqual({ success: false, error: 'Falha ao registrar notificações' });
      expect(consoleErrorSpy).toHaveBeenCalled();
      consoleErrorSpy.mockRestore();
    });

    it('returns error if validation fails', async () => {
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      const invalidSubscription = {
        keys: { p256dh: 'p256dh-key', auth: 'auth-key' } // missing endpoint
      };

      const result = await notificationActions.saveSubscription(invalidSubscription);

      expect(result).toEqual({ success: false, error: 'Falha ao registrar notificações' });
      expect(consoleErrorSpy).toHaveBeenCalled();
      consoleErrorSpy.mockRestore();
    });
  });

  describe('createNotification', () => {
    it('creates a notification successfully', async () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test.supabase.co';
      process.env.SUPABASE_SERVICE_ROLE_KEY = 'service-role-key';

      const mockNotification = { id: 'notif-1', title: 'Test', body: 'Body' };
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_USER_ID } } }) },
        from: vi.fn(() => ({
          select: vi.fn(() => ({
            eq: vi.fn(() => ({
              single: vi.fn().mockResolvedValue({
                data: { role: 'student', trainer_id: null },
                error: null
              })
            }))
          }))
        })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      const mockAdminClient = {
        from: vi.fn(() => ({
          insert: vi.fn(() => ({
            select: vi.fn(() => ({
              single: vi.fn().mockResolvedValue({ data: mockNotification, error: null })
            }))
          }))
        })),
      };
      (createClient as ReturnType<typeof vi.fn>).mockReturnValue(mockAdminClient);

      const validData = {
        user_id: MOCK_USER_ID,
        type: 'info',
        title: 'Test',
        body: 'Body',
      };

      const result = await notificationActions.createNotification(validData);

      expect(result).toEqual(mockNotification);
    });

    it('returns error if validation fails', async () => {
      const invalidData = {
        type: 'info',
      }; // missing required fields

      const result = await notificationActions.createNotification(invalidData);

      expect(result).toHaveProperty('success', false);
      expect(result).toHaveProperty('error');
    });

    it('returns error if DB insert fails', async () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test.supabase.co';
      process.env.SUPABASE_SERVICE_ROLE_KEY = 'service-role-key';

      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_USER_ID } } }) },
        from: vi.fn(() => ({
          select: vi.fn(() => ({
            eq: vi.fn(() => ({
              single: vi.fn().mockResolvedValue({
                data: { role: 'student', trainer_id: null },
                error: null
              })
            }))
          }))
        })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      const mockAdminClient = {
        from: vi.fn(() => ({
          insert: vi.fn(() => ({
            select: vi.fn(() => ({
              single: vi.fn().mockResolvedValue({ data: null, error: new Error('DB Error') })
            }))
          }))
        })),
      };
      (createClient as ReturnType<typeof vi.fn>).mockReturnValue(mockAdminClient);

      const validData = {
        user_id: MOCK_USER_ID,
        type: 'info',
        title: 'Test',
      };

      const result = await notificationActions.createNotification(validData);

      expect(result).toEqual({ success: false, error: 'DB Error' });
      consoleErrorSpy.mockRestore();
    });
  });

  describe('getUserNotifications', () => {
    it('fetches user notifications', async () => {
      const mockNotifications = [{ id: '1' }, { id: '2' }];
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_USER_ID } } }) },
        from: vi.fn(() => ({
          select: vi.fn(() => ({
            eq: vi.fn(() => ({
              order: vi.fn(() => ({
                limit: vi.fn().mockResolvedValue({ data: mockNotifications, error: null })
              }))
            }))
          }))
        })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      const result = await notificationActions.getUserNotifications();

      expect(result).toEqual(mockNotifications);
    });

    it('throws error if unauthorized', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      await expect(notificationActions.getUserNotifications()).rejects.toThrow('Não autorizado');
      consoleErrorSpy.mockRestore();
    });
  });

  describe('getUnreadCount', () => {
    it('returns unread count', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_USER_ID } } }) },
        from: vi.fn(() => ({
          select: vi.fn(() => ({
            eq: vi.fn(() => ({
              eq: vi.fn().mockResolvedValue({ count: 5, error: null })
            }))
          }))
        })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      const result = await notificationActions.getUnreadCount();

      expect(result).toBe(5);
    });

    it('returns 0 if user is null', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      const result = await notificationActions.getUnreadCount();

      expect(result).toBe(0);
    });
  });

  describe('markAsRead', () => {
    it('marks notification as read', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_USER_ID } } }) },
        from: vi.fn(() => ({
          update: vi.fn(() => ({
            eq: vi.fn(() => ({
              eq: vi.fn().mockResolvedValue({ error: null })
            }))
          }))
        })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      const result = await notificationActions.markAsRead('notif-1');

      expect(result).toEqual({ success: true });
    });

    it('throws error if unauthorized', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      await expect(notificationActions.markAsRead('notif-1')).rejects.toThrow('Não autorizado');
      consoleErrorSpy.mockRestore();
    });
  });

  describe('markAllAsRead', () => {
    it('marks all notifications as read', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_USER_ID } } }) },
        from: vi.fn(() => ({
          update: vi.fn(() => ({
            eq: vi.fn(() => ({
              eq: vi.fn().mockResolvedValue({ error: null })
            }))
          }))
        })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      const result = await notificationActions.markAllAsRead();

      expect(result).toEqual({ success: true });
    });

    it('throws error if unauthorized', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      await expect(notificationActions.markAllAsRead()).rejects.toThrow('Não autorizado');
      consoleErrorSpy.mockRestore();
    });
  });
