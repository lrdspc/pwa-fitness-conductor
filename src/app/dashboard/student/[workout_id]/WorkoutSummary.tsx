import Link from 'next/link';

export default function WorkoutSummary({ totalSets, totalVolume }: { totalSets: number; totalVolume: number }) {
  return (
    <div className="card" style={{ textAlign: 'center', background: '#000', color: '#fff' }}>
      <h2>Workout Complete!</h2>
      <p>You have logged {totalSets} sets.</p>
      <p>Total Volume: {totalVolume}kg</p>
      <Link href="/dashboard/student" className="brutalist-button secondary" style={{ marginTop: '1rem', display: 'inline-block' }}>
        Back to Dashboard
      </Link>
    </div>
  );
}