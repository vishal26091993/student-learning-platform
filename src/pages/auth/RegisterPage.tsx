import { useState } from "react"

import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
  User,
} from "lucide-react"

import { Link, useNavigate } from "react-router-dom"

import AuthLayout from "@/components/auth/AuthLayout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

function RegisterPage() {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] =
    useState(false)

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false)

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [mobile, setMobile] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] =
    useState("")

  const [acceptedTerms, setAcceptedTerms] =
    useState(false)

  const [error, setError] = useState("")

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()

    setError("")

    if (
      !fullName ||
      !email ||
      !mobile ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all required fields.")
      return
    }

    if (password.length < 6) {
      setError(
        "Password must contain at least 6 characters."
      )
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      return
    }

    if (!acceptedTerms) {
      setError(
        "Please accept the terms and conditions."
      )
      return
    }

    /*
     * Temporary frontend registration.
     *
     * Later:
     *
     * POST /api/auth/register
     */

    navigate("/dashboard")
  }

  return (
    <AuthLayout
      title="Create your account"
      description="Start your learning journey today."
    >

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        {/* Error */}
        {error && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {/* Full name */}
        <div className="space-y-2">

          <label
            htmlFor="fullName"
            className="text-sm font-medium"
          >
            Full name
          </label>

          <div className="relative">

            <User className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(event) =>
                setFullName(event.target.value)
              }
              className="pl-10"
              autoComplete="name"
            />

          </div>

        </div>

        {/* Email */}
        <div className="space-y-2">

          <label
            htmlFor="registerEmail"
            className="text-sm font-medium"
          >
            Email address
          </label>

          <div className="relative">

            <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              id="registerEmail"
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

        {/* Mobile */}
        <div className="space-y-2">

          <label
            htmlFor="mobile"
            className="text-sm font-medium"
          >
            Mobile number
          </label>

          <div className="relative">

            <Phone className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              id="mobile"
              type="tel"
              placeholder="+91 98765 43210"
              value={mobile}
              onChange={(event) =>
                setMobile(event.target.value)
              }
              className="pl-10"
              autoComplete="tel"
            />

          </div>

        </div>

        {/* Password */}
        <div className="space-y-2">

          <label
            htmlFor="registerPassword"
            className="text-sm font-medium"
          >
            Password
          </label>

          <div className="relative">

            <LockKeyhole className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              id="registerPassword"
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Create a password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              className="pl-10 pr-10"
              autoComplete="new-password"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  (previous) => !previous
                )
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>

          </div>

        </div>

        {/* Confirm password */}
        <div className="space-y-2">

          <label
            htmlFor="confirmPassword"
            className="text-sm font-medium"
          >
            Confirm password
          </label>

          <div className="relative">

            <LockKeyhole className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              id="confirmPassword"
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(
                  event.target.value
                )
              }
              className="pl-10 pr-10"
              autoComplete="new-password"
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(
                  (previous) => !previous
                )
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showConfirmPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>

          </div>

        </div>

        {/* Terms */}
        <label className="flex items-start gap-3 text-sm">

          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(event) =>
              setAcceptedTerms(
                event.target.checked
              )
            }
            className="mt-0.5 size-4 shrink-0"
          />

          <span className="text-muted-foreground">
            I agree to the{" "}
            <button
              type="button"
              className="font-medium text-primary hover:underline"
            >
              Terms & Conditions
            </button>{" "}
            and{" "}
            <button
              type="button"
              className="font-medium text-primary hover:underline"
            >
              Privacy Policy
            </button>
            .
          </span>

        </label>

        {/* Submit */}
        <Button
          type="submit"
          className="h-11 w-full"
        >
          Create account
        </Button>

        {/* Login */}
        <p className="text-center text-sm text-muted-foreground">

          Already have an account?{" "}

          <Link
            to="/login"
            className="font-medium text-primary hover:underline"
          >
            Sign in
          </Link>

        </p>

      </form>

    </AuthLayout>
  )
}

export default RegisterPage