import "./App.css";
import { useState } from "react";
import Login from "./components/Login";
import DailylogList from "./components/dailylog/DailylogList";
import CreateDailylog from "./components/dailylog/CreateDailylog";
import SearchEngine from "./components/SeachEngine";
function App() {

    const [dailyLogs, setDailyLogs] = useState([
        {
            id: 1,
            date: "2026-12-12",
            calories: 2800,
        },
        {
            id: 2,
            date: "2025-12-14",
            calories: 5000,
        },
    ]);

    function addDailyLog(newLog) {
        setDailyLogs([...dailyLogs, newLog]);
    }

    return (
        <div>
            <Login />
            <SearchEngine/>
            <CreateDailylog onCreate={addDailyLog} />

            <DailylogList dailylogs={dailyLogs} />
        </div>
    );
}

export default App;