import InviteStudentForm from './InviteStudentForm'

export default function TrainerDashboard() {
  return (
    <div>
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>PAINEL DO TREINADOR</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <InviteStudentForm />
        <div style={{ border: '6px solid black', padding: '2rem', background: 'white' }}>
          <h2>MEUS ALUNOS</h2>
          <p>Gerencie seus alunos e acompanhe o progresso.</p>
        </div>
        <div style={{ border: '6px solid black', padding: '2rem', background: 'white' }}>
          <h2>BIBLIOTECA DE TREINOS</h2>
          <p>Crie e edite planos de exercícios.</p>
        </div>
      </div>
    </div>
  )
}
