import { useEffect, useState } from "react";
import "./App.css";
import MainDashboard from "./components/MainDashboard";

// A published site can't reach a backend on localhost, so without an address it
// runs as a demo.
const API_URL =
  process.env.REACT_APP_API_URL ||
  (process.env.NODE_ENV === "production" ? "" : "http://localhost:5002");

// fetch() only rejects on network failure, so treat error responses as errors too
const readJson = (res) => {
  if (!res.ok) throw new Error(`Server responded with ${res.status}`);
  return res.json();
};

function App() {
  const [liveCount, setLiveCount] = useState(0);
  const [runtime, setRuntime] = useState(0);
  const [history, setHistory] = useState([]);
  const [batteryLevel, setBatteryLevel] = useState(100); // Example initial battery level

  // Fetch live shredder data periodically
  useEffect(() => {
    if (!API_URL) return;
    const fetchData = () => {
      fetch(`${API_URL}/api/shredder/live`)
        .then(readJson)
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
    if (!API_URL) return;
    fetch(`${API_URL}/api/shredder/history`)
      .then(readJson)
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
    if (!API_URL) return;
    fetch(`${API_URL}/api/shredder/command`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ command: cmd }),
    })
      .then(readJson)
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
      isDemo={!API_URL}
    />
  );
}

export default App;
