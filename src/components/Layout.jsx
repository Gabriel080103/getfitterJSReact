
import { NavLink, Outlet, useNavigate } from "react-router";
import { UseAuth } from "../context/UseAuth.js";
import styles from "../css/Layout.module.css";

function Layout() {
    const { isLoggedIn, logout } = UseAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/", { replace: true });
    }

    return (
        <div className={styles.layout}>

            <header className={styles.header}>

                <div className={styles.logo}>
                    <NavLink to="/">getFitter</NavLink>
                </div>

                <nav className={styles.nav}>
                    <NavLink to="/">Hjem</NavLink>
                    <NavLink to="/dailylog">Daglige logge</NavLink>
                    <NavLink to="/history">Historik</NavLink>
                    <NavLink to="/about">Om GetFitter</NavLink>
                    {isLoggedIn && (
                        <NavLink to="/profile">Min profil</NavLink>
                    )}
                </nav>

                <div className={styles.account}>
                    {isLoggedIn ? (
                        <button
                            type="button"
                            onClick={handleLogout}
                        >
                            Log ud
                        </button>
                    ) : (
                        <>
                            <NavLink to="/login">Log ind</NavLink>
                            <NavLink to="/signUp">Opret bruger</NavLink>
                        </>
                    )}
                </div>

            </header>

            <main className={styles.main}>
                <Outlet />
            </main>

            <footer className={styles.footer}>
                <p>© 2026 GetFitter - Din kost, samlet et sted</p>
            </footer>

        </div>
    );
}

export default Layout;
