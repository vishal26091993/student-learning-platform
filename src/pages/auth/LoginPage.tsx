import { useState } from "react"

import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react"

import { Link, useNavigate } from "react-router-dom"

import AuthLayout from "@/components/auth/AuthLayout"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

function LoginPage() {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] =
    useState(false)

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()

    /*
     * Temporary frontend login.
     *
     * Later this will call:
     *
     * POST /api/auth/login
     *
     * Node.js backend will validate credentials
     * and return authentication token.
     */

    if (!email || !password) {
      return
    }

    navigate("/dashboard")
  }

  return (
    <AuthLayout
      title="Welcome back"
      description="Sign in to continue your learning journey."
    >

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        {/* Email */}
        <div className="space-y-2">

          <label
            htmlFor="email"
            className="text-sm font-medium"
          >
            Email address
          </label>

          <div className="relative">

            <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              id="email"
              type="email"
              placeholder="student@example.com"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              className="pl-10"
              autoComplete="email"
            />

          </div>

        </div>

        {/* Password */}
        <div className="space-y-2">

          <div className="flex items-center justify-between">

            <label
              htmlFor="password"
              className="text-sm font-medium"
            >
              Password
            </label>

            <Link
              to="/forgot-password"
              className="text-sm font-medium text-primary hover:underline"
            >
              Forgot password?
            </Link>

          </div>

          <div className="relative">

            <LockKeyhole className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              className="pl-10 pr-10"
              autoComplete="current-password"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  (previous) => !previous
                )
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label={
                showPassword
                  ? "Hide password"
                  : "Show password"
              }
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>

          </div>

        </div>

        {/* Remember */}
        <label className="flex items-center gap-2 text-sm">

          <input
            type="checkbox"
            className="size-4 rounded border"
          />

          <span className="text-muted-foreground">
            Remember me
          </span>

        </label>

        {/* Submit */}
        <Button
          type="submit"
          className="h-11 w-full"
        >
          Sign in
        </Button>

        {/* Register */}
        <p className="text-center text-sm text-muted-foreground">

          Don't have an account?{" "}

          <Link
            to="/register"
            className="font-medium text-primary hover:underline"
          >
            Create account
          </Link>

        </p>

      </form>

    </AuthLayout>
  )
}

export default LoginPage