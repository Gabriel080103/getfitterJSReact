
import { NavLink, Outlet, useLocation } from "react-router";
import styles from "../css/Layout.module.css";

function Layout() {
    const location = useLocation();

    return (
        <div className={styles.layout}>

            <header className={styles.header}>
                <nav className={styles.nav}>

                    {location.pathname !== "/" && (
                        <NavLink to="/">Hjem</NavLink>
                    )}

                    {location.pathname !== "/dailylog" && (
                        <NavLink to="/dailylog">
                            Daglige logge
                        </NavLink>
                    )}

                    {location.pathname !== "/history" && (
                        <NavLink to="/history">Historik</NavLink>
                    )}

                    {location.pathname !== "/about" && (
                        <NavLink to="/about">Om GetFitter</NavLink>
                    )}

                    {location.pathname !== "/login" && (
                        <NavLink to="/login">Login</NavLink>
                    )}

                    {location.pathname !== "/signUp" && (
                        <NavLink to="/signUp">Sign Up</NavLink>
                    )}

                </nav>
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
