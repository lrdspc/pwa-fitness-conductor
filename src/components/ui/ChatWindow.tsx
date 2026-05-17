'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { createClient } from '@/lib/supabase/supabase';
import { Message } from '@/lib/types';
import { sendMessage } from '@/app/actions/chat-actions';
import { BrutalistButton } from './BrutalistButton';

export function ChatWindow({ currentUserId, otherUserId, otherUserName }: { currentUserId: string, otherUserId: string, otherUserName: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    // Load history
    const loadHistory = async () => {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .or(`and(sender_id.eq.${currentUserId},receiver_id.eq.${otherUserId}),and(sender_id.eq.${otherUserId},receiver_id.eq.${currentUserId})`)
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Erro ao carregar mensagens:', error);
        setLoading(false);
        return;
      }
      if (data) setMessages(data);
      setLoading(false);
    };

    loadHistory();

    // Subscribe to new messages
    const channel = supabase
      .channel('chat_messages')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `sender_id=eq.${otherUserId},receiver_id=eq.${currentUserId}`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new as Message]);
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `sender_id=eq.${currentUserId},receiver_id=eq.${otherUserId}`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new as Message]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentUserId, otherUserId, supabase]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const content = newMessage;
    setNewMessage('');
    
    const res = await sendMessage({ receiver_id: otherUserId, content });
    if (!res.success) {
      alert('Erro ao enviar mensagem');
    }
  };

  if (loading) return <div className="card">Carregando conversa...</div>;

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '500px', padding: 0, overflow: 'hidden' }}>
      <div style={{ background: '#000', color: '#fff', padding: '1rem', fontWeight: 'bold' }}>
        CHAT COM {otherUserName.toUpperCase()}
      </div>
      
      <div 
        ref={scrollRef}
        style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', background: '#f4f4f0' }}
      >
        {messages.map((msg) => {
          const isMe = msg.sender_id === currentUserId;
          return (
            <div 
              key={msg.id} 
              style={{ 
                alignSelf: isMe ? 'flex-end' : 'flex-start',
                maxWidth: '80%',
                background: isMe ? '#39FF14' : '#fff',
                color: '#000',
                padding: '0.75rem',
                border: '3px solid #000',
                boxShadow: '4px 4px 0px #000',
                fontSize: '0.9rem',
                position: 'relative'
              }}
            >
              {msg.content}
              <div style={{ fontSize: '0.65rem', marginTop: '0.25rem', opacity: 0.7, textAlign: 'right' }}>
                {new Date(msg.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          );
        })}
      </div>

      <form onSubmit={handleSendMessage} style={{ padding: '1rem', borderTop: '4px solid #000', background: '#fff', display: 'flex', gap: '0.5rem' }}>
        <input 
          type="text" 
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Digite sua mensagem..."
          style={{ flex: 1, padding: '0.75rem', border: '3px solid #000', outline: 'none' }}
        />
        <BrutalistButton type="submit">ENVIAR</BrutalistButton>
      </form>
    </div>
  );
}
