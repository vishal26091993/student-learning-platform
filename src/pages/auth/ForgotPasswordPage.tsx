import { useState } from "react"

import {
  ArrowLeft,
  Mail,
} from "lucide-react"

import { Link } from "react-router-dom"

import AuthLayout from "@/components/auth/AuthLayout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()

    setError("")

    if (!email) {
      setError("Please enter your email address.")
      return
    }

    setSubmitted(true)

    /*
     * Later:
     *
     * POST /api/auth/forgot-password
     */
  }

  return (
    <AuthLayout
      title="Forgot your password?"
      description="Enter your email and we'll help you reset your password."
    >

      {submitted ? (
        <div className="space-y-6">

          <div className="rounded-xl border bg-muted/30 p-5">

            <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
              <Mail className="size-5 text-primary" />
            </div>

            <h3 className="mt-4 font-semibold">
              Check your email
            </h3>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              If an account exists for{" "}
              <span className="font-medium text-foreground">
                {email}
              </span>
              , we've sent instructions to reset your
              password.
            </p>

          </div>

          <Link
            to="/login"
            className="inline-flex h-10 w-full items-center justify-center rounded-md border bg-background px-4 text-sm font-medium hover:bg-muted"
          >
            <ArrowLeft className="mr-2 size-4" />
            Back to sign in
          </Link>

        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {error && (
            <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
              {error}
            </div>
          )}

          <div className="space-y-2">

            <label
              htmlFor="forgotEmail"
              className="text-sm font-medium"
            >
              Email address
            </label>

            <div className="relative">

              <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                id="forgotEmail"
                type="email"
                placeholder="student@example.com"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                className="pl-10"
              />

            </div>

          </div>

          <Button
            type="submit"
            className="h-11 w-full"
          >
            Send reset instructions
          </Button>

          <Link
            to="/login"
            className="inline-flex h-10 w-full items-center justify-center text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="mr-2 size-4" />
            Back to sign in
          </Link>

        </form>
      )}

    </AuthLayout>
  )
}

export default ForgotPasswordPage