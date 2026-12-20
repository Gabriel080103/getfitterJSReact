import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/Layout";
import History from "./pages/History.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Login from "./pages/Login.jsx"
import SignUp from "./pages/SignUp.jsx"
import Profile from "./pages/Profile";
import { AuthProvider } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {

    return (
    <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/history" element={<History />} />
            </Route>
          <Route path="about" element={<About />} />
          <Route path="signUp" element={<SignUp />} />
          <Route path="login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />

        </Route>
      </Routes>
      </AuthProvider>
    </BrowserRouter>
        
    );
}

export default App;