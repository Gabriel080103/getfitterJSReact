
import styles from "../css/Dailylog.module.css";
import global from "../css/global.module.css";
function Dailylog() {
    return (
        <div className={styles.dailylogPage}>

            <div className={global.mainH1}>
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
