
import { useState } from "react";
import { useNavigate } from "react-router";
import { UseAuth } from "../context/UseAuth";

function LoginComponent() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { loginUser } = UseAuth();
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await loginUser({
                username,
                password
            });

            navigate("/", { replace: true });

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

export default LoginComponent;
