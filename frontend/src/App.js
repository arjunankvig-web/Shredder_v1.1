import { useEffect, useState } from "react";
import "./App.css";
import MainDashboard from "./components/MainDashboard";

function App() {
  const [liveCount, setLiveCount] = useState(0);
  const [runtime, setRuntime] = useState(0);
  const [history, setHistory] = useState([]);
  const [batteryLevel, setBatteryLevel] = useState(100); // Example initial battery level

  // Fetch live shredder data periodically
  useEffect(() => {
    const fetchData = () => {
      fetch("http://localhost:5002/api/shredder/live")
        .then((res) => res.json())
        .then((data) => {
          setLiveCount(data.count);
          setRuntime(data.runtimeRemaining);
        })
        .catch((err) => console.error(err));
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  // Fetch shredder history once on mount
  useEffect(() => {
    fetch("http://localhost:5002/api/shredder/history")
      .then((res) => res.json())
      .then((data) => setHistory(data))
      .catch((err) => console.error("Error fetching history:", err));
  }, []);

  // Example: Simulate battery level change (replace with real data)
  useEffect(() => {
    const batteryInterval = setInterval(() => {
      setBatteryLevel((prev) => (prev > 0 ? prev - 1 : 100));
    }, 60000);
    return () => clearInterval(batteryInterval);
  }, []);

  // Function to send commands to the shredder backend
  const sendCommand = (cmd) => {
    fetch("http://localhost:5002/api/shredder/command", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ command: cmd }),
    })
      .then((res) => res.json())
      .then((msg) => {
        console.log(msg.message); // Replace with toast or UI notification if needed
      })
      .catch((err) => console.error(err));
  };

  return (
    <MainDashboard
      liveCount={liveCount}
      runtime={runtime}
      history={history}
      batteryLevel={batteryLevel}
      onCommand={sendCommand}
    />
  );
}

export default App;
