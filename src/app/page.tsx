import styles from "./page.module.css";

/**
 * The landing page of the application.
 * @return {JSX.Element} The rendered home page.
 */
export function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>PWA Personal Trainer</h1>
      <p className={styles.subtitle}>Raw. Bold. Results.</p>
      <div className={styles.container}>
        <div className={styles.card}>
          <h2>Workout Tracking</h2>
          <p>Offline first. No excuses.</p>
        </div>
        <div className={styles.card}>
          <h2>Student Management</h2>
          <p>Control the grind.</p>
        </div>
      </div>
    </main>
  );
}

export default Home;
