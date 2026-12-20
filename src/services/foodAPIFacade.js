const API_BASE_URL = "https://api.getfitter.dk/api";
const TOKEN_KEY = "jwtToken";


export async function deleteFoodAmount(foodAmountId) {
    const token = localStorage.getItem(TOKEN_KEY);

    const response = await fetch(
        `${API_BASE_URL}/meals/food/${foodAmountId}`,
        {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        }
    );

    if (!response.ok) {
        throw new Error("Kunne ikke slette madvaren");
    }
}
// Søg efter mad via Open Food Facts
export async function searchFood(search) {
    const token = localStorage.getItem(TOKEN_KEY);

    const response = await fetch(
        `${API_BASE_URL}/food?search=${encodeURIComponent(search)}`,
        {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        }
    );

    if (!response.ok) {
        throw new Error("Kunne ikke søge efter mad");
    }

    return await response.json();
}

// Gem mad i vores egen database
export async function saveFood(food) {
    const token = localStorage.getItem(TOKEN_KEY);

    const response = await fetch(`${API_BASE_URL}/food`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(food)
    });

    if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Kunne ikke søge efter mad");
}
    return await response.json();
}

export async function addFoodToDailyLog(mealName, foodId, gram) {
    const token = localStorage.getItem(TOKEN_KEY);

    const response = await fetch(`${API_BASE_URL}/dailylogs/food`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
            mealName: mealName,
            foodId: foodId,
            gram: Number(gram)
        })
    });

    if (!response.ok) {
        throw new Error("Kunne ikke tilføje mad til dagens dagbog");
    }

    return await response.json();
}
export async function getDailyLogs() {
    const token = localStorage.getItem(TOKEN_KEY);

    const response = await fetch(`${API_BASE_URL}/dailylogs`, {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error("Kunne ikke hente dagens måltider");
    }

    return await response.json();

    
}