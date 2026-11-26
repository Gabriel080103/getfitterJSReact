import { useState, useEffect } from "react";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        console.log("Login component loaded");
    }, []);

    async function login() {
        const response = await fetch("http://localhost:7070/api/auth/login");

        if (!response.ok) {
            throw new Error("Could not login");
        }
    }
    async function signUp() {
        
        const response = await fetch("http://localhost:7070/api/users");

        if (!response.ok) {
            throw new Error("Could not login");
        }
    }

    return (
        <div>
            <h1>Login</h1>
            <form>
                <label htmlFor="username">Username</label>
                <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <label htmlFor="password">Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button onClick={login}>Login</button>
                <button onClick ={signUp}>Sign up</button>
            </form>
        </div>
    );
}

export default Login;