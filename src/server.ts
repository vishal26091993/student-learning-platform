import dotenv from "dotenv"

dotenv.config()

import app from "./app.js"

import pool from "./config/database.js"

const PORT =
  Number(process.env.PORT || 5000)

async function startServer() {

  try {

    /*
     * Test database connection
     */
    const connection =
      await pool.getConnection()

    console.log(
      "✅ MySQL database connected"
    )

    connection.release()

    /*
     * Start API
     */
    app.listen(
      PORT,
      () => {

        console.log(
          `🚀 API running on http://localhost:${PORT}`
        )

      }
    )

  } catch (error) {

    console.error(
      "❌ Unable to connect to MySQL:",
      error
    )

    process.exit(1)
  }
}

startServer()