
import styles from "../css/Home.module.css";

function Home() {
    return (
        <div className={styles.page}>

            {/* Intro og dato */}
            <section className={styles.intro}>
                <div>
                    <p className={styles.eyebrow}>DIN KOSTDAGBOG</p>
                    <h1>Et enkelt overblik over din dag</h1>
                    <p>Saml dine måltider, og se hvad du har spist – ét måltid ad gangen.</p>
                </div>

                <div className={styles.date}>
                    <p>Fredag 13. november 2026</p>
                    <button>Vælg dato</button>
                </div>
            </section>

            {/* Hovedlayout med CSS Grid */}
            <div className={styles.contentGrid}>

                {/* Venstre kolonne */}
                <section className={styles.mealsColumn}>

                    <div className={styles.sectionHeader}>
                        <h2>Dagens måltider</h2>
                        <span>2 måltider</span>
                    </div>

                    {/* Morgenmad */}
                    <div className={styles.mealCard}>
                        <h3>Morgenmad</h3>

                        <div className={styles.foodList}>
                            <div className={styles.foodRow}>
                                <span>Havregryn</span>
                                <span>60 g</span>
                            </div>

                            <div className={styles.foodRow}>
                                <span>Letmælk</span>
                                <span>200 g</span>
                            </div>

                            <div className={styles.foodRow}>
                                <span>Banan</span>
                                <span>120 g</span>
                            </div>
                        </div>

                        <div className={styles.mealFooter}>
                            <button>Tilføj mad</button>
                            <span>Rediger måltid</span>
                        </div>
                    </div>

                    {/* Frokost */}
                    <div className={styles.mealCard}>
                        <h3>Frokost</h3>

                        <div className={styles.foodList}>
                            <div className={styles.foodRow}>
                                <span>Rugbrød</span>
                                <span>100 g</span>
                            </div>

                            <div className={styles.foodRow}>
                                <span>Æg</span>
                                <span>100 g</span>
                            </div>

                            <div className={styles.foodRow}>
                                <span>Tomat</span>
                                <span>100 g</span>
                            </div>
                        </div>

                        <div className={styles.mealFooter}>
                            <button>Tilføj mad</button>
                            <span>Rediger måltid</span>
                        </div>
                    </div>

                    <button className={styles.createMeal}>
                        Opret et måltid
                    </button>

                </section>

                {/* Højre kolonne */}
                <aside className={styles.sidebar}>

                    <div className={styles.addFood}>
                        <h2>Tilføj mad</h2>

                        <p>Søg efter en madvare, og vælg mængden.</p>

                        <input
                            type="text"
                            placeholder="Søg efter mad..."
                        />

                        <div className={styles.searchResult}>
                            <small>SØGERESULTAT</small>
                            <strong>Havregryn</strong>
                            <span>Fra Open Food Facts</span>
                        </div>

                        <div className={styles.formFields}>
                            <label>
                                Mængde i gram
                                <input type="number" defaultValue="60" />
                            </label>

                            <label>
                                Måltid
                                <select defaultValue="Morgenmad">
                                    <option>Morgenmad</option>
                                    <option>Frokost</option>
                                    <option>Aftensmad</option>
                                    <option>Mellemmåltid</option>
                                </select>
                            </label>
                        </div>

                        <button className={styles.addButton}>
                            Tilføj til morgenmad
                        </button>
                    </div>

                    <div className={styles.tip}>
                        <h3>Lidt ad gangen er også en start</h3>
                        <p>
                            Du behøver ikke registrere alt på én gang.
                            Start med dit næste måltid.
                        </p>
                    </div>

                </aside>

            </div>

        </div>
    );
}

export default Home;