export function calculateRisk(transaction) {
  let risk = 0
  let reasons = []

  // 🔴 Rule 1: High amount
  if (transaction.amount > 10000) {
    risk += 40
    reasons.push("High transaction amount")
  }

  // 🌍 Rule 2: Suspicious location
  if (transaction.location && transaction.location !== "Germany") {
    risk += 30
    reasons.push("Unusual location")
  }

  // ⚡ Rule 3: Rapid transactions (simulated)
  if (transaction.amount > 5000 && Math.random() > 0.7) {
    risk += 50
    reasons.push("High frequency transaction pattern")
  }

  return {
    risk,
    reasons
  }
}
