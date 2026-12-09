import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/Layout";
import History from "./pages/History.jsx";
import Dailylog from "./pages/Dailylog.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Login from "./pages/Login.jsx"
import SignUp from "./pages/SignUp.jsx"


function App() {

    return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="dailylog" element={<Dailylog />} />
          <Route path="history" element={<History />} />
          <Route path="about" element={<About />} />
          <Route path="signUp" element={<SignUp />} />
          <Route path="login" element={<Login />} />

        </Route>
      </Routes>
    </BrowserRouter>
        
    );
}

export default App;