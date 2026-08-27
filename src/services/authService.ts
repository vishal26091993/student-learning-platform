import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

import pool from "../config/database.js"

interface LoginUser {
  id: number
  first_name: string
  last_name: string
  email: string
  password: string
  role: "student" | "admin"
  status: "active" | "inactive" | "blocked"
}

export async function loginUser(
  email: string,
  password: string
) {
  const [rows] = await pool.query(
    `
      SELECT
        id,
        first_name,
        last_name,
        email,
        password,
        role,
        status
      FROM users
      WHERE email = ?
      LIMIT 1
    `,
    [email]
  )

  const users =
    rows as LoginUser[]

  if (users.length === 0) {
    throw new Error(
      "Invalid email or password."
    )
  }

  const user = users[0]

  if (user.status !== "active") {
    throw new Error(
      "Your account is not active."
    )
  }

  const passwordValid =
    await bcrypt.compare(
      password,
      user.password
    )

  if (!passwordValid) {
    throw new Error(
      "Invalid email or password."
    )
  }

  const secret =
    process.env.JWT_SECRET

  if (!secret) {
    throw new Error(
      "JWT_SECRET is not configured."
    )
  }

  const token =
    jwt.sign(
      {
        userId: user.id,
        role: user.role,
      },
      secret,
      {
        expiresIn:
          process.env.JWT_EXPIRES_IN ||
          "7d",
      } as jwt.SignOptions
    )

  await pool.query(
    `
      UPDATE users
      SET last_login_at = NOW()
      WHERE id = ?
    `,
    [user.id]
  )

  return {
    token,

    user: {
      id: user.id,
      firstName:
        user.first_name,
      lastName:
        user.last_name,
      email: user.email,
      role: user.role,
    },
  }
}