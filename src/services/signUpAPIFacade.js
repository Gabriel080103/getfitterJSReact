
const API_BASE_URL = "https://api.getfitter.dk/api"
const signUpAPI = "/users"
async function signUp(credentials) {
  const response = await fetch(API_BASE_URL + signUpAPI, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
   if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Oprettelse af ny bruger fejlede");
  } else {
    console.log("Du oprettede en ny bruger");
  }
  const data = await response.json();
  return data;
}
export {signUp};
