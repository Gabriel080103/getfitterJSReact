
import { NavLink, Outlet } from "react-router";
import styles from "../css/Layout.module.css";

function Layout() {

    return (
        <div className={styles.layout}>

            {/* HEADER */}
            <header className={styles.header}>

                <div className={styles.logo}>
                    <NavLink to="/">getFitter</NavLink>
                </div>

               <nav className={styles.nav}>
    <NavLink to="/">Hjem</NavLink>
    <NavLink to="/dailylog">Daglige logge</NavLink>
    <NavLink to="/history">Historik</NavLink>
    <NavLink to="/about">Om GetFitter</NavLink>
</nav>

<div className={styles.account}>
    <NavLink to="/login">Login</NavLink>
    <NavLink to="/signUp">Sign Up</NavLink>
</div>

            </header>

            {/* MAIN CONTENT */}
            <main className={styles.main}>
                <Outlet />
            </main>

            {/* FOOTER */}
            <footer className={styles.footer}>
                <p>© 2026 GetFitter - Din kost, samlet et sted</p>
            </footer>

        </div>
    );
}

export default Layout;
