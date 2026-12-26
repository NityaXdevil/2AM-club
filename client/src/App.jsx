import { useEffect, useState } from "react";

function App() {

  const [message, setMessage] = useState("Connecting...");

  useEffect(() => {
    fetch("/api/health")
    .then((response) => response.json())
    .then((data) => setMessage(data.message))
    .catch(() => setMessage("Backend connection failed"));
  }, []);

  return (
    <main>
      <h1> 2AM Club</h1>
      <p> {message}</p>
    </main>
  );
  
}

export default App;