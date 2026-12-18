
import { useState } from "react";
import {
  searchFood,
  saveFood,
  addFoodToDailyLog,
} from "../services/foodAPIFacade";
import styles from "../css/Home.module.css";

function SearchEngine({ onFoodAdded }) {
  const [search, setSearch] = useState("");
  const [foods, setFoods] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);
  const [gram, setGram] = useState(100);
  const [mealName, setMealName] = useState("Morgenmad");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Søg efter mad
  async function handleSearch(event) {
    event.preventDefault();

    if (!search.trim()) return;

    try {
      setError("");
      setMessage("");
      setFoods([]);
      setSelectedFood(null);
      setLoading(true);

      const data = await searchFood(search.trim());

      setFoods(data);

      if (data.length === 0) {
        setMessage("Ingen madvarer fundet.");
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  // Gem mad og tilføj til dagens DailyLog
  async function handleSave() {
    if (!selectedFood) {
      setError("Vælg en madvare først");
      return;
    }

    if (Number(gram) <= 0) {
      setError("Mængden skal være større end 0 gram");
      return;
    }

    try {
      setError("");
      setMessage("");

      const savedFood = await saveFood(selectedFood);

      await addFoodToDailyLog(
        mealName,
        savedFood.foodId,
        Number(gram)
      );

      setMessage("Madvaren er tilføjet!");

      if (onFoodAdded) {
        await onFoodAdded();
      }

      setSelectedFood(null);
      setGram(100);
    } catch (error) {
      setError(error.message);
    }
  }

  // Beregn kalorier
  const calories = selectedFood?.nutriments?.["energy-kcal_100g"];

  return (
    <div>
      <h2>Tilføj mad</h2>

      {/* Søgefelt */}
      <form onSubmit={handleSearch} className={styles.searchForm}>
        <input
          type="text"
          placeholder="Søg efter mad..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setFoods([]);
            setSelectedFood(null);
            setError("");
            setMessage("");
          }}
        />

        <button
          type="submit"
          className={styles.searchButton}
          disabled={loading}
        >
          {loading ? "Søger..." : "Søg"}
        </button>
      </form>

      {/* Fejl og beskeder */}
      {error && <p>{error}</p>}
      {message && <p>{message}</p>}

      {/* Søgeresultater */}
      {loading && <p>Søger efter madvarer...</p>}

      <div className={styles.searchResults}>
        {foods.slice(0, 20).map((food) => (
          <div
            key={food.code}
            className={`${styles.searchResultCard} ${
              selectedFood?.code === food.code
                ? styles.selectedFood
                : ""
            }`}
            onClick={() => setSelectedFood(food)}
          >
            <div>
              <strong>{food.product_name || "Ukendt madvare"}</strong>
              <span>{food.brands || "Fra Open Food Facts"}</span>
            </div>

            <div className={styles.foodCalories}>
              {food.nutriments?.["energy-kcal_100g"] != null
                ? `${Math.round(food.nutriments["energy-kcal_100g"])} kcal / 100 g`
                : "Kalorier ikke oplyst"}
            </div>
          </div>
        ))}
      </div>

      {/* Valgt madvare */}
      {selectedFood && (
        <div>
          <h3>{selectedFood.product_name}</h3>

          <p>
            Kalorier pr. 100 g:{" "}
            {calories != null
              ? `${Math.round(calories)} kcal`
              : "Ikke oplyst"}
          </p>

          <p>
            Kalorier i valgt mængde:{" "}
            {calories != null
              ? `${Math.round((calories * Number(gram)) / 100)} kcal`
              : "Ikke oplyst"}
          </p>

          {/* Mængde */}
          <label>
            Mængde i gram
            <input
              type="number"
              min="1"
              value={gram}
              onChange={(e) => setGram(e.target.value)}
            />
          </label>

          {/* Måltid */}
          <label>
            Måltid
            <select
              value={mealName}
              onChange={(e) => setMealName(e.target.value)}
            >
              <option value="Morgenmad">Morgenmad</option>
              <option value="Frokost">Frokost</option>
              <option value="Aftensmad">Aftensmad</option>
              <option value="Snack">Snack</option>
            </select>
          </label>

          {/* Gem mad */}
          <button
            className={styles.addButton}
            onClick={handleSave}
          >
            Gem mad
          </button>
        </div>
      )}
    </div>
  );
}

export default SearchEngine;
