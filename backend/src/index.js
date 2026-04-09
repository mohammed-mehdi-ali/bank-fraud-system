import express from "express"
import cors from "cors"
import transactionRoutes from "./routes/transactionRoutes.js"

const app = express()

// ✅ FORCE CORS (this WILL work)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:5173")
  res.header("Access-Control-Allow-Headers", "*")
  res.header("Access-Control-Allow-Methods", "*")
  next()
})

// (optional but fine)
app.use(cors())

app.use(express.json())

app.get("/", (req, res) => {
  res.send("🚀 Fraud Detection API is running")
})

app.use("/transactions", transactionRoutes)

app.listen(3000, () => {
  console.log("🔥 Server running on port 3000")
})
