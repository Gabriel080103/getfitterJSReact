import { useState } from "react";
import { signUp } from "../services/signUpAPIFacade.js";

function SignUpComponent() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const data = await signUp({
                username: username,
                password: password,
            });

            console.log("SignUp successful", data);
        } catch (error) {
            setError(error.message);
        }
    }

    return { username, setUsername, password, setPassword, error, handleSubmit };
}

export default SignUpComponent;