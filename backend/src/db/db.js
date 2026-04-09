import pkg from 'pg'

const { Pool } = pkg

const pool = new Pool({
  user: 'memo',
  host: 'localhost',
  database: 'fraud_db',
  password: '',
  port: 5432
})

export default pool
