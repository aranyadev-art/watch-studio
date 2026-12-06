
import { useState } from "react";

function Addition() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAddition() {
    if (num1 === "" || num2 === "") {
      setError("Please enter both numbers");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await fetch(
         "https://watch-studio-2zgp.onrender.com/addition",
         {
           method: "POST",
           headers: {
             "Content-Type": "application/json",
           },
           body: JSON.stringify({
             num1: Number(num1),
             num2: Number(num2),
           }),
         }
       );

      if (!response.ok) {
        throw new Error("Backend request failed");
      }

      const data = await response.json();
      setResult(data.result);

    } catch (err) {
      setError("Backend connection failed. Please check the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Python Addition App</h1>

      <input
        type="number"
        placeholder="Enter first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Enter second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <br /><br />

      <button onClick={handleAddition} disabled={loading}>
        {loading ? "Calculating..." : "Add Numbers"}
      </button>

      {result !== null && (
        <h2>Result: {result}</h2>
      )}

      {error && (
        <p style={{ color: "red" }}>{error}</p>
      )}
    </div>
  );
}

export default Addition;
