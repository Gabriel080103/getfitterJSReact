
import styles from "../css/About.module.css";

function About() {
    return (
        <div className={styles.aboutPage}>
            <section className={styles.hero}>
                <h1 className={styles.title}>Om GetFitter</h1>
                <p className={styles.intro}>
                    GetFitter hjælper dig med at holde styr på din kost,
                    dine måltider og dit daglige kalorieindtag.
                    Vi samler dine kostvaner ét sted, så du får et bedre
                    overblik over din hverdag.
                </p>
            </section>

            <h2 className={styles.sectionTitle}>Hvad kan GetFitter?</h2>

            <div className={styles.cardGrid}>
                <div className={styles.card}>
                    <h3>Daglig kostlog</h3>
                    <p>
                        Registrer dine daglige måltider og få et samlet
                        overblik over, hvad du spiser.
                    </p>
                </div>

                <div className={styles.card}>
                    <h3>Kalorieoverblik</h3>
                    <p>
                        Hold styr på dit kalorieindtag og følg dine
                        kostvaner gennem dagen.
                    </p>
                </div>

                <div className={styles.card}>
                    <h3>Historik</h3>
                    <p>
                        Se tilbage på dine tidligere registreringer
                        og følg udviklingen i dine kostvaner.
                    </p>
                </div>
            </div>

            <section className={styles.bottomSection}>
                <h2>Vores formål</h2>
                <p>
                    GetFitter skal gøre det nemmere at skabe overblik
                    over kosten og give brugeren et enkelt værktøj
                    til at følge sine daglige madvaner.
                </p>
            </section>
        </div>
    );
}

export default About;
