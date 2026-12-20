const API_BASE_URL = "https://api.getfitter.dk/api";
const apiLogin = "/auth/login";
const TOKEN_KEY = "jwtToken";

function saveJwtToken(jwt) {
    if (jwt) {
        localStorage.setItem(TOKEN_KEY, jwt);
    }
}

export async function login(credentials) {
    const response = await fetch(API_BASE_URL + apiLogin, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials)
    });

    if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Login fejlede");
}

    const data = await response.json();

    const jwt = data?.token ?? data?.jwt ?? data?.accessToken;

    if (!jwt) {
        throw new Error("Login response did not contain a JWT token");
    }

    saveJwtToken(jwt);

    return data;
}