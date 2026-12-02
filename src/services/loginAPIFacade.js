const API_BASE_URL = "http://localhost:7070";
const apiLogin = "/api/auth/login";
const TOKEN_KEY = "jwtToken";

function saveJwtToken(jwt) {
  if (typeof window !== "undefined" && jwt) {
    localStorage.setItem(TOKEN_KEY, jwt);
  }
}

export async function login(credentials) {
  const response = await fetch(API_BASE_URL + apiLogin, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  if (!response.ok) {
    throw new Error(`Login failed: ${response.status}`);
  } else {
    console.log("Du loggede ind");
  }

  const data = await response.json();
  const jwt = data?.token ?? data?.jwt ?? data?.accessToken;

  if (!jwt) {
    throw new Error("Login response did not contain a JWT token");
  }
  saveJwtToken(jwt);
  return data;
}

function logout() {}
function getTokenData() {}

function fetchData(url, options) {}
