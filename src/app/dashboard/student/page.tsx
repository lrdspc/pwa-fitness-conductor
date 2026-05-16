export default function StudentDashboard() {
  return (
    <div>
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>STUDENT DASHBOARD</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div style={{ border: '6px solid black', padding: '2rem', background: '#39FF14', color: 'black' }}>
          <h2>TODAY'S WORKOUT</h2>
          <p>Get ready to hit the gym.</p>
          <button style={{ marginTop: '1rem', padding: '1rem', background: 'black', color: 'white', fontWeight: 'bold', border: 'none' }}>START NOW</button>
        </div>
        <div style={{ border: '6px solid black', padding: '2rem', background: 'white' }}>
          <h2>MY PROGRESS</h2>
          <p>View your consistency and gains.</p>
        </div>
        <div style={{ border: '6px solid black', padding: '2rem', background: 'white' }}>
          <h2>MESSAGES</h2>
          <p>Chat with your trainer.</p>
        </div>
      </div>
    </div>
  )
}
