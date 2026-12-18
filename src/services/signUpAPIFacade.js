//import {login} from "services/loginAPIFacade.js"
const API_BASE_URL = "https://api.getfitter.dk/api"
const signUpAPI = "/api/users"
async function signUp(credentials) {
  const response = await fetch(API_BASE_URL + signUpAPI, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
   if (!response.ok) {
    throw new Error(`Oprettelse fejlede: ${response.status}`);
  } else {
    console.log("Du oprettede en ny bruger");
   // await login(credentials)
  }
  const data = await response.json();
  return data;
}
export {signUp};
