import { NavLink, Outlet, useLocation } from "react-router";

function Layout() {

  const location = useLocation();

 return (
    <>
      <header>
        <nav aria-label="Primær navigation">

          {location.pathname !== "/" && (
            <NavLink to="/">Hjem</NavLink>
          )}

          {location.pathname !== "/dailylog" && (
            <NavLink to="/dailylog"> Daglige logge</NavLink>
          )}

          {location.pathname !== "/history" && (
            <NavLink to="/history"> Historik</NavLink>
          )}

          {location.pathname !== "/about" && (
            <NavLink to="/about"> Om getFitter</NavLink>
          )}
          {location.pathname !== "/login" && (
            <NavLink to="/login"> Login</NavLink>
          )}
          {location.pathname !== "/signUp" && (
            <NavLink to="/signUp"> Sign Up</NavLink>
          )}


        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>© 2026 GetFitter - Din kost, samlet et sted</p>
      </footer>
    </>
  );
}
export default Layout;