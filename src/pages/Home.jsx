
import { useEffect, useState } from "react";
import styles from "../css/Home.module.css";
import SearchEngine from "../components/SearchEngine.jsx";
import { getDailyLogs, deleteFoodAmount } from "../services/foodAPIFacade";
import { UseAuth } from "../context/UseAuth.js";
import { NavLink } from "react-router";

function Home() {
  const { isLoggedIn } = UseAuth();

  const [dailyLog, setDailyLog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadDailyLog() {
    try {
      setError("");

      const logs = await getDailyLogs();

      const today = new Date();
      const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

      const todaysLog = logs.find((log) => {
        const logKey = Array.isArray(log.createdAt)
          ? `${log.createdAt[0]}-${String(log.createdAt[1]).padStart(2, "0")}-${String(log.createdAt[2]).padStart(2, "0")}`
          : String(log.createdAt).slice(0, 10);

        return logKey === todayKey;
      });

      setDailyLog(todaysLog || null);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteFood(foodAmountId) {
    try {
      await deleteFoodAmount(foodAmountId);
      await loadDailyLog();
    } catch (error) {
      setError(error.message);
    }
  }

  useEffect(() => {
    if (isLoggedIn) {
      setLoading(true);
      loadDailyLog();
    } else {
      setDailyLog(null);
      setLoading(false);
      setError("");
    }
  }, [isLoggedIn]);

  const today = new Date();

  const formattedDate = today.toLocaleDateString("da-DK", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className={styles.page}>

      {!isLoggedIn ? (
        // VISNING FOR IKKE-LOGGEDE BRUGERE
        <section className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>VELKOMMEN TIL GETFITTER</p>

            <h1>Tag kontrol over din kost</h1>

            <p>
              Med GetFitter kan du holde styr på dine måltider,
              kalorier og din daglige kost.
            </p>

            <div className={styles.guestActions}>
              <NavLink to="/login" className={styles.guestButton}>
                Log ind
              </NavLink>

              <NavLink to="/signUp" className={styles.guestButtonSecondary}>
                Opret bruger
              </NavLink>
            </div>
          </div>
        </section>

      ) : (
        // VISNING FOR LOGGEDE BRUGERE
        <>
          <section className={styles.intro}>
            <div>
              <p className={styles.eyebrow}>DIN KOSTDAGBOG</p>
              <h1>Et enkelt overblik over din dag</h1>
              <p>
                Saml dine måltider, og se hvad du har spist – ét måltid ad gangen.
              </p>
            </div>

            <div className={styles.date}>
              <p>{formattedDate}</p>
            </div>
          </section>

          <div className={styles.contentGrid}>
            <section className={styles.mealsColumn}>
              <div className={styles.sectionHeader}>
                <h2>Dagens måltider</h2>
                <span>{dailyLog?.meals?.length || 0} måltider</span>
              </div>

              {loading && <p>Henter dagens måltider...</p>}

              {error && <p>{error}</p>}

              {!loading && !error && !dailyLog && (
                <p>Du har endnu ikke tilføjet mad i dag.</p>
              )}

              {dailyLog?.meals?.map((meal) => (
                <div className={styles.mealCard} key={meal.id}>
                  <h3>{meal.mealName}</h3>

                  <div className={styles.foodList}>
                    {meal.foodAmounts.map((food) => (
                      <div className={styles.foodRow} key={food.id}>
                        <span>{food.foodName}</span>

                        <span>
                          {food.amount} g · {Math.round(food.calories)} kcal
                        </span>

                        <button
                          onClick={() => handleDeleteFood(food.id)}
                          className={styles.deleteButton}
                        >
                          Slet
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className={styles.mealFooter}>
                    <span>I alt: {Math.round(meal.totalCalories)} kcal</span>
                  </div>
                </div>
              ))}

              <div className={styles.mealCard}>
                <h3>Dagens samlede kalorier</h3>
                <h2>{Math.round(dailyLog?.totalCalories || 0)} kcal</h2>
              </div>
            </section>

            <aside className={styles.sidebar}>
              <div className={styles.addFood}>
                <SearchEngine onFoodAdded={loadDailyLog} />
              </div>

              <div className={styles.tip}>
                <h3>Lidt ad gangen er også en start</h3>
                <p>
                  Du behøver ikke registrere alt på én gang. Start med dit næste
                  måltid.
                </p>
              </div>
            </aside>
          </div>
        </>
      )}

    </div>
  );
}

export default Home;
