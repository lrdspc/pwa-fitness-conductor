'use client'

import { useActionState } from 'react'
import { inviteStudent, type ActionResponse } from '@/app/actions/invite-student'

export default function InviteStudentForm({ initialTestState }: { initialTestState?: ActionResponse }) {
  const [state, formAction, isPending] = useActionState(inviteStudent, initialTestState || null);


  return (
    <div style={{ border: '6px solid black', padding: '2rem', background: 'white' }}>
      <h2>CONVIDAR ALUNO</h2>
      <p style={{ marginBottom: '1rem' }}>Envie um link mágico para um novo aluno.</p>
      
      <form action={formAction} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input 
          type="text" 
          name="full_name" 
          placeholder="NOME DO ALUNO" 
          required 
          style={{ padding: '1rem', border: '4px solid black', fontSize: '1rem', fontWeight: 'bold' }}
        />
        <input 
          type="email" 
          name="email" 
          placeholder="E-MAIL DO ALUNO" 
          required 
          style={{ padding: '1rem', border: '4px solid black', fontSize: '1rem', fontWeight: 'bold' }}
        />
        <button 
          type="submit" 
          disabled={isPending}
          style={{ padding: '1rem', border: 'none', background: 'black', color: 'white', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem' }}
        >
          {isPending ? 'ENVIANDO...' : 'CONVIDAR'}
        </button>
      </form>

      {state && (
        <div style={{ marginTop: '1rem', padding: '1rem', background: state.success ? '#39FF14' : 'red', color: state.success ? 'black' : 'white', fontWeight: 'bold' }}>
          {state.message}
        </div>
      )}
    </div>
  )
}
