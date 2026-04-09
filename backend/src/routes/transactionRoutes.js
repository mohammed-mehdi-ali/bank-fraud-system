import express from 'express'
import { calculateRisk } from '../services/fraudEngine.js'
import pool from '../db/db.js'

const router = express.Router()

router.post('/', async (req, res) => {
  try {
    console.log("🔥 ROUTE HIT")

    const transaction = req.body
    console.log("📩 Incoming transaction:", transaction)

    // ✅ SAVE TRANSACTION
    const txResult = await pool.query(
      'INSERT INTO transactions (amount, location) VALUES ($1, $2) RETURNING *',
      [transaction.amount, transaction.location]
    )

    const savedTx = txResult.rows[0]
    console.log("💾 Saved transaction:", savedTx)

    // 🔥 FRAUD LOGIC
    const result = calculateRisk(transaction)
    console.log("🧠 Risk result:", result)

    // 🚨 SAVE ALERT
    if (result.risk > 50) {
      await pool.query(
        'INSERT INTO alerts (transaction_id, risk, reasons) VALUES ($1, $2, $3)',
        [savedTx.id, result.risk, result.reasons.join(', ')]
      )

      console.log("🚨 Alert stored in DB")
    }

    res.json({
      message: "Transaction stored & analyzed",
      risk: result.risk,
      reasons: result.reasons
    })

  } catch (error) {
    console.error("❌ ERROR:", error)
    res.status(500).json({ error: "Internal server error" })
  }
})

export default router
