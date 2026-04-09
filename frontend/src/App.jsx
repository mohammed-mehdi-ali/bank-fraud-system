import { useState } from "react"

function App() {
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const sendTransaction = async () => {
    try {
      const response = await fetch("http://localhost:3000/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          amount: 20000,
          location: "Russia"
        })
      })

      const data = await response.json()
      setMessage(`Risk: ${data.risk} | ${data.reasons.join(", ")}`)
      setError("")

    } catch (err) {
      setError("Cannot connect to backend")
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>🚀 Fraud Detection Dashboard</h1>

      <button onClick={sendTransaction}>
        Send Test Transaction
      </button>

      {message && <p style={{ color: "lightgreen" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  )
}

export default App
