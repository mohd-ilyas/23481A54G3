import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [notifications, setNotifications] = useState([]);

  async function loadNotifications() {
    try {
      const response = await axios.get(
        "http://localhost:4000/api/notifications"
      );

      setNotifications(response.data);
    } catch (error) {
      console.error("Failed to fetch notifications");
    }
  }

  useEffect(() => {
    loadNotifications();
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Notification Dashboard</h1>

      {notifications.map((item, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ddd",
            padding: "12px",
            marginBottom: "12px",
            borderRadius: "8px"
          }}
        >
          <h3>{item.title || "Notification"}</h3>
          <p>{item.message || "No message available"}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
