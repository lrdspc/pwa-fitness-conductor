export default function StudentDashboard() {
  return (
    <div>
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>PAINEL DO ALUNO</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div style={{ border: '6px solid black', padding: '2rem', background: '#39FF14', color: 'black' }}>
          <h2>TREINO DE HOJE</h2>
          <p>Prepare-se para o treino.</p>
          <button style={{ marginTop: '1rem', padding: '1rem', background: 'black', color: 'white', fontWeight: 'bold', border: 'none' }}>COMEÇAR AGORA</button>
        </div>
        <div style={{ border: '6px solid black', padding: '2rem', background: 'white' }}>
          <h2>MEU PROGRESSO</h2>
          <p>Veja sua consistência e ganhos.</p>
        </div>
        <div style={{ border: '6px solid black', padding: '2rem', background: 'white' }}>
          <h2>MENSAGENS</h2>
          <p>Converse com seu treinador.</p>
        </div>
      </div>
    </div>
  )
}
