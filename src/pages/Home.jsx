import styles from "../css/Home.module.css";

function Home() {
    return (
        <>
            <h1>Min dag</h1>

            <div className={styles.dashboard}>

                <div className={styles.card}>
                    <h2>Kalorier</h2>
                    <p>2000 kcal</p>
                </div>

                <div className={styles.card}>
                    <h2>Måltider</h2>
                    <p>3 måltider</p>
                </div>

                <div className={styles.wideCard}>
                    <h2>Seneste aktivitet</h2>
                    <p>Her vises dine seneste måltider.</p>
                </div>

            </div>
        </>
    );
}

export default Home;