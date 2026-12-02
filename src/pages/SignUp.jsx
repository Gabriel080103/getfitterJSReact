import SignUpComponent from "../components/SignUpComponent";

function SignUp() {
    const {
        username, setUsername,
        password, setPassword,
        error, handleSubmit
    } = SignUpComponent();

    return (
        <div>
            <h2>Opret en bruger</h2>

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

                <button type="submit">Opret</button>

                {error && <p style={{ color: "red" }}>{error}</p>}
            </form>
        </div>
    );
}

export default SignUp;