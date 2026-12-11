
import LoginComponent from "../components/LoginComponent";
import styles from "../css/Login.module.css";

function Login() {
    const {
    username,
    setUsername,
    password,
    setPassword,
    error,
    loading,
    handleSubmit
} = LoginComponent();

    return (
        <div className={styles.loginPage}>
            <div className={styles.loginCard}>
                <h1 className={styles.title}>Velkommen tilbage</h1>
                <p className={styles.subtitle}>
                    Log ind på din GetFitter-konto
                </p>

                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.formGroup}>
                        <label htmlFor="username">Brugernavn</label>
                        <input
                            id="username"
                            type="text"
                            placeholder="Indtast brugernavn"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="password">Adgangskode</label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Indtast adgangskode"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
    className={styles.submitButton}
    type="submit"
    disabled={loading}
>
    {loading ? "Logger ind..." : "Log ind"}
</button>

                    {error && <p className={styles.error}>{error}</p>}
                </form>
            </div>
        </div>
    );
}

export default Login;
