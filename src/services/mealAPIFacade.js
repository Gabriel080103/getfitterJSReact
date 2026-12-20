
const API_BASE_URL = "https://api.getfitter.dk/api";
const TOKEN_KEY = "jwtToken";

export async function getAllMeals() {
    const token = localStorage.getItem(TOKEN_KEY);

    const response = await fetch(`${API_BASE_URL}/meals`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Accept": "application/json"
        }
    });

    if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Kunne ikke hente dine meals");
}

    return await response.json();
}
