
import { useState } from "react";

function Addition() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleAddition() {
    if (num1 === "" || num2 === "") {
      setError("Please enter both numbers");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/addition", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          num1: Number(num1),
          num2: Number(num2),
        }),
      });

      if (!response.ok) {
        throw new Error("Backend error");
      }

      const data = await response.json();
      setResult(data.result);
      setError("");
    } catch {
      setError("Cannot connect to Python backend");
    }
  }

  return (
    <div>
      <h2>Python Addition</h2>

      <input
        type="number"
        placeholder="First number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <button onClick={handleAddition}>Add</button>

      {result !== null && <h3>Result: {result}</h3>}
      {error && <p>{error}</p>}
    </div>
  );
}

export default Addition;
