import express from "express"
import cors from "cors"
import courseRoutes from "./routes/courseRoutes.js"
import authRoutes from "./routes/authRoutes.js"
import studentRoutes from "./routes/studentRoutes.js"
import examRoutes from "./routes/examRoutes.js"

const app = express()

app.use(
  cors({
    origin: [
      "http://localhost:5173",
    ],
    credentials: true,
  })
)

app.use(express.json())

app.use(express.urlencoded({
  extended: true,
}))

app.get(
  "/api/health",
  (_req, res) => {
    res.json({
      success: true,
      message:
        "Student Learning Platform API is running",
    })
  }
)


app.use("/api/courses", courseRoutes)
app.use("/api/auth",authRoutes)
app.use("/api/student",studentRoutes)
app.use("/api/exams", examRoutes)

export default app