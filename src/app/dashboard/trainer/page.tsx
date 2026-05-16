export default function TrainerDashboard() {
  return (
    <div>
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>TRAINER DASHBOARD</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div style={{ border: '6px solid black', padding: '2rem', background: 'white' }}>
          <h2>MY STUDENTS</h2>
          <p>Manage your roster and track progress.</p>
        </div>
        <div style={{ border: '6px solid black', padding: '2rem', background: 'white' }}>
          <h2>WORKOUT LIBRARY</h2>
          <p>Create and edit exercise plans.</p>
        </div>
        <div style={{ border: '6px solid black', padding: '2rem', background: 'white' }}>
          <h2>ANALYTICS</h2>
          <p>View performance metrics.</p>
        </div>
      </div>
    </div>
  )
}
