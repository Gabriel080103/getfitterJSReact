
import styles from "../css/History.module.css";

function History() {
    return (
        <div className={styles.historyPage}>

            <div className={styles.historyHeader}>
                <h1>Historik</h1>
            </div>

            <div className={styles.historyList}>

                <div className={styles.historyEmpty}>
                    <p>Din historik bliver vist her.</p>
                </div>

            </div>

        </div>
    );
}

export default History;
