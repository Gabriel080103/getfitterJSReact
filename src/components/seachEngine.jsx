import { useState } from "react";

function SearchEngine() {

    const [search, setSearch] = useState("");
    const [foods, setFoods] = useState([]);
    const [error, setError] = useState("");

    async function handleSearch(event) {
        event.preventDefault();

        try {
            setError("");

            const response = await fetch(
               "http://localhost:7070/api/food?search=" + encodeURIComponent(search)
            , {
                method: "GET",
                header: {
                    "Authorization": 'Bearer ${token}'
                }
            });

            if (!response.ok) {
                throw new Error("Could not fetch foods");
            }

            const data = await response.json();

            setFoods(data);

        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div>
            <h2>Food Search</h2>

            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="Search for food..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button type="submit">
                    Search
                </button>
            </form>

            {error && <p>{error}</p>}

            {foods.map((food) => (
                <div key={food.id}>
                    <p>{food.name}</p>
                </div>
            ))}
        </div>
    );
}

export default SearchEngine;