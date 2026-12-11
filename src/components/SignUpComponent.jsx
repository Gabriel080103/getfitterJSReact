
import { useState } from "react";
import { useNavigate } from "react-router";
import { signUp } from "../services/signUpAPIFacade.js";

function SignUpComponent() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await signUp({
                username,
                password
            });

            navigate("/login", { replace: true });

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    return {
        username,
        setUsername,
        password,
        setPassword,
        error,
        loading,
        handleSubmit
    };
}

export default SignUpComponent;
