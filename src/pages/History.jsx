import { useEffect, useState } from "react";
import styles from "../css/History.module.css";

import { getAllDailyLogs } from "../services/dailyLogAPIFacade";

function History() {
  const [dailyLogs, setDailyLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchHistory() {
      try {
        const data = await getAllDailyLogs();
        setDailyLogs(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchHistory();
  }, []);

  if (loading) {
    return <p>Loading history...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }
  function formatDate(dateString) {
    if (!dateString) return "";

    const year = dateString[0];
    const month = dateString[1];
    const day = dateString[2];

    const date = new Date(year, month - 1, day);

    return date.toLocaleDateString("da-DK", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  return (
    <div className={styles.historyPage}>
      <div className={styles.historyHeader}>
        <div>
          <h1>Historik</h1>
          <p>Se dine tidligere måltider og dit daglige indtag.</p>
        </div>
      </div>

      <div className={styles.historyList}>
        {dailyLogs.length === 0 ? (
          <div className={styles.historyEmpty}>
            <p>Din historik bliver vist her.</p>
          </div>
        ) : (
          dailyLogs.map((dailyLog) => (
            <div key={dailyLog.id} className={styles.historyCard}>
              <h2 className={styles.historyDate}>
                {formatDate(dailyLog.createdAt)}
              </h2>

              {dailyLog.meals?.map((meal) => (
                <div key={meal.id} className={styles.historyMeal}>
                  <h3>{meal.mealName}</h3>

                  {meal.foodAmounts?.map((foodAmount) => (
                    <div key={foodAmount.id} className={styles.historyFood}>
                      <span>{foodAmount.foodName}</span>
                      <span>
                        {foodAmount.amount} g · {Math.round(foodAmount.calories)} kcal
                      </span>
                    </div>
                  ))}

                  <div className={styles.mealCalories}>
                    I alt: {Math.round(meal.totalCalories)} kcal
                  </div>
                </div>
              ))}

              <div className={styles.dailyCalories}>
                <h3>Dagens samlede kalorier</h3>
                <h2>{Math.round(dailyLog.totalCalories || 0)} kcal</h2>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default History;
