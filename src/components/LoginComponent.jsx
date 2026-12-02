import { useState } from "react";
import { login } from "../services/loginAPIFacade.js";

function LoginComponent() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const data = await login({
                username: username,
                password: password,
            });

            console.log("Login successful", data);
        } catch (error) {
            setError(error.message);
        }
    }

    return { username, setUsername, password, setPassword, error, handleSubmit };
}

export default LoginComponent;