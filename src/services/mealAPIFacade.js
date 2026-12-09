
const API_BASE_URL = "http://localhost:7070";
const TOKEN_KEY = "jwtToken";

export async function getAllMeals() {
    const token = localStorage.getItem(TOKEN_KEY);

    const response = await fetch(`${API_BASE_URL}/api/meals`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Accept": "application/json"
        }
    });

    if (!response.ok) {
        throw new Error("Could not fetch meals");
    }

    return await response.json();
}
