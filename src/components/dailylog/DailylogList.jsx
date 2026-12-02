
import styles from "../../css/Dailylog.module.css";

function DaiylogList({ dailylogs }) {
    return (
        <div className={styles.dailylogList}>

            {dailylogs.map((log) => (
                <div className={styles.dailylogCard} key={log.id}>

                    <h2>Daglig log</h2>

                    <p>Dato: {log.date}</p>

                    <p className={styles.calories}>
                        {log.calories} kcal
                    </p>

                </div>
            ))}

        </div>
    );
}

export default DaiylogList;
