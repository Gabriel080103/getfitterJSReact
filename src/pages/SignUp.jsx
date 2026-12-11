
    import SignUpComponent from "../components/SignUpComponent";
    import styles from "../css/SignUp.module.css";

    function SignUp() {
        const {
    username,
    setUsername,
    password,
    setPassword,
    error,
    loading,
    handleSubmit
} = SignUpComponent();

        return (
            <div className={styles.signUpPage}>
                <div className={styles.signUpCard}>
                    <h1 className={styles.title}>Opret en bruger</h1>
                    <p className={styles.subtitle}>
                        Bliv en del af GetFitter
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
        {loading ? "Opretter bruger..." : "Opret bruger"}
    </button>

                        {error && <p className={styles.error}>{error}</p>}
                    </form>
                </div>
            </div>
        );
    }

    export default SignUp;
