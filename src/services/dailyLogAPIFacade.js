
const API_BASE_URL = "https://api.getfitter.dk/api";
const TOKEN_KEY = "jwtToken";

export async function getAllDailyLogs() {
    const token = localStorage.getItem(TOKEN_KEY);

    const response = await fetch(`${API_BASE_URL}/api/dailylogs`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Accept": "application/json"
        }
    });

    if (!response.ok) {
        throw new Error("Could not fetch daily logs");
    }

    return await response.json();
}
