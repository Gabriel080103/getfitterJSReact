import LoginComponent from "../components/LoginComponent";

function Login() {
    const {
        username,
        setUsername,
        password,
        setPassword,
        error,
        handleSubmit
    } = LoginComponent();

    return (
        <div>
            <h2>Login to GetFit</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Username</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit">Login</button>

                {error && <p style={{ color: "red" }}>{error}</p>}
            </form>
        </div>
    );
}

export default Login;