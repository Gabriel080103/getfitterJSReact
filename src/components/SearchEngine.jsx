import { useState } from "react";
import {
  searchFood,
  saveFood,
  addFoodToDailyLog,
} from "../services/foodAPIFacade";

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

    if (!search.trim()) {
      return;
    }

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

      // Gem madvaren i vores database
      const savedFood = await saveFood(selectedFood);

      // Tilføj madvaren til dagens DailyLog
      await addFoodToDailyLog(mealName, savedFood.foodId, Number(gram));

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

  return (
    <div>
      <h2>Tilføj mad</h2>

      {/* Søgefelt */}
      <form onSubmit={handleSearch}>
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

        <button type="submit" disabled={loading}>
          {loading ? "Søger..." : "Søg"}
        </button>
      </form>

      {error && <p>{error}</p>}
      {message && <p>{message}</p>}

      {/* Søgeresultater */}
      {loading && <p>Søger efter madvarer...</p>}

      {foods.map((food) => (
        <div
          key={food.code}
          onClick={() => setSelectedFood(food)}
          style={{
            cursor: "pointer",
            padding: "10px",
            margin: "5px 0",
            border:
              selectedFood?.code === food.code
                ? "2px solid #285F96"
                : "1px solid #ccc",
            borderRadius: "8px",
            backgroundColor:
              selectedFood?.code === food.code ? "#e5f0fa" : "white",
          }}
        >
          <strong>{food.product_name}</strong>
          <span style={{ display: "block" }}>
            {food.brands || "Fra Open Food Facts"}
          </span>
        </div>
      ))}

      {/* Valgt madvare */}
      {selectedFood && (
        <div>
          <h3>{selectedFood.product_name}</h3>

          <label>
            Mængde i gram
            <input
              type="number"
              min="1"
              value={gram}
              onChange={(e) => setGram(e.target.value)}
            />
          </label>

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

          <button onClick={handleSave}>Gem mad</button>
        </div>
      )}
    </div>
  );
}

export default SearchEngine;
