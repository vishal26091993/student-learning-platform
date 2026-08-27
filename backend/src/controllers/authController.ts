import {
  Request,
  Response,
} from "express"

import {
  loginUser,
} from "../services/authService.js"

import {
  AuthRequest,
} from "../middleware/authMiddleware.js"

import bcrypt from "bcryptjs"
import pool from "../config/database.js"



export async function login(
  req: Request,
  res: Response
) {
  try {

    const {
      email,
      password,
    } = req.body

    if (
      !email ||
      typeof email !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Email is required.",
      })
    }

    if (
      !password ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Password is required.",
      })
    }

    const result =
      await loginUser(
        email.trim().toLowerCase(),
        password
      )

    return res.json({
      success: true,
      message: "Login successful.",
      data: result,
    })

  } catch (error) {

    const message =
      error instanceof Error
        ? error.message
        : "Unable to login."

    return res.status(401).json({
      success: false,
      message,
    })
  }
}
export async function me(
  req: AuthRequest,
  res: Response
) {
  try {

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message:
          "Authentication required.",
      })
    }

    const [rows] =
      await pool.query(
        `
          SELECT
            id,
            first_name,
            last_name,
            email,
            role,
            status,
            last_login_at,
            created_at
          FROM users
          WHERE id = ?
          LIMIT 1
        `,
        [req.user.userId]
      )

    const users =
      rows as Array<{
        id: number
        first_name: string
        last_name: string
        email: string
        role: string
        status: string
        last_login_at: Date | null
        created_at: Date
      }>

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message:
          "User not found.",
      })
    }

    const user = users[0]

    return res.json({
      success: true,
      data: {
        id: user.id,
        firstName:
          user.first_name,
        lastName:
          user.last_name,
        email: user.email,
        role: user.role,
        status: user.status,
        lastLoginAt:
          user.last_login_at,
        createdAt:
          user.created_at,
      },
    })

  } catch (error) {

    console.error(
      "Error fetching current user:",
      error
    )

    return res.status(500).json({
      success: false,
      message:
        "Unable to fetch current user.",
    })
  }
}
export async function register(
  req: Request,
  res: Response
) {
  try {
    const {
      firstName,
      lastName,
      email,
      password,
      phone,
    } = req.body

    if (
      !firstName ||
      !lastName ||
      !email ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message:
          "First name, last name, email and password are required.",
      })
    }

    const normalizedEmail =
      String(email).trim().toLowerCase()

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message:
          "Password must be at least 6 characters.",
      })
    }

    /*
     * Check existing user
     */
    const [existingRows] =
      await pool.query(
        `
          SELECT id
          FROM users
          WHERE email = ?
          LIMIT 1
        `,
        [normalizedEmail]
      )

    const existingUsers =
      existingRows as Array<{
        id: number
      }>

    if (existingUsers.length > 0) {
      return res.status(409).json({
        success: false,
        message:
          "An account with this email already exists.",
      })
    }

    /*
     * Hash password
     */
    const passwordHash =
      await bcrypt.hash(password, 12)

    /*
     * Create user
     */
    const [userResult] =
      await pool.query(
        `
          INSERT INTO users
          (
            first_name,
            last_name,
            email,
            password,
            role,
            status
          )
          VALUES (?, ?, ?, ?, 'student', 'active')
        `,
        [
          firstName.trim(),
          lastName.trim(),
          normalizedEmail,
          passwordHash,
        ]
      )

    const userInsert =
      userResult as {
        insertId: number
      }

    const userId =
      userInsert.insertId

    /*
     * Create student profile
     */
    const [studentResult] =
      await pool.query(
        `
          INSERT INTO students
          (
            user_id,
            phone
          )
          VALUES (?, ?)
        `,
        [
          userId,
          phone?.trim() || null,
        ]
      )

    const studentInsert =
      studentResult as {
        insertId: number
      }

    return res.status(201).json({
      success: true,
      message:
        "Student account created successfully.",
      data: {
        userId,
        studentId:
          studentInsert.insertId,
        firstName:
          firstName.trim(),
        lastName:
          lastName.trim(),
        email:
          normalizedEmail,
        role: "student",
      },
    })

  } catch (error) {

    console.error(
      "Student registration error:",
      error
    )

    return res.status(500).json({
      success: false,
      message:
        "Unable to create student account.",
    })
  }
}