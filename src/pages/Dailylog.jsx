
import styles from "../css/Dailylog.module.css";

function Dailylog() {
    return (
        <div className={styles.dailylogPage}>

            <div className={styles.dailylogHeader}>
                <h1>Daglig log</h1>

                <button className={styles.createButton}>
                    Opret ny log
                </button>
            </div>

            <div>
                <h2>Mine daglige logge</h2>

                {/* DailylogList skal indsættes her */}
            </div>

        </div>
    );
}

export default Dailylog;
