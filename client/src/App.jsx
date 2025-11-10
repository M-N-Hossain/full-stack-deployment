import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [messsage, setMessage] = useState("");
  useEffect(() => {
    fetch("http://localhost:3000/api/message")
      .then((res) => res.json())
      .then((data) => setMessage(data.message));
  }, []);

  return (
    <div>
      <h1>Welcome to frontend</h1>
      <p> data: {messsage} </p>
    </div>
  );
}

export default App;
