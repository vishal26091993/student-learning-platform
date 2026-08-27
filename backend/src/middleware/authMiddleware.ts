import {
  NextFunction,
  Request,
  Response,
} from "express"

import jwt from "jsonwebtoken"

export interface AuthRequest
  extends Request {
  user?: {
    userId: number
    role: "student" | "admin"
  }
}

interface JwtPayload {
  userId: number
  role: "student" | "admin"
  iat?: number
  exp?: number
}

export function authenticateToken(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {

    const authHeader =
      req.headers.authorization

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message:
          "Authorization token is required.",
      })
    }

    const [
      scheme,
      token,
    ] = authHeader.split(" ")

    if (
      scheme !== "Bearer" ||
      !token
    ) {
      return res.status(401).json({
        success: false,
        message:
          "Invalid authorization format.",
      })
    }

    const secret =
      process.env.JWT_SECRET

    if (!secret) {
      return res.status(500).json({
        success: false,
        message:
          "JWT_SECRET is not configured.",
      })
    }

    const decoded =
      jwt.verify(
        token,
        secret
      ) as JwtPayload

    req.user = {
      userId: decoded.userId,
      role: decoded.role,
    }

    next()

  } catch (error) {

    console.error(
      "JWT authentication error:",
      error
    )

    return res.status(401).json({
      success: false,
      message:
        "Invalid or expired token.",
    })
  }
}