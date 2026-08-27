import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react"

import {
  FormEvent,
  useState,
} from "react"

import { Link } from "react-router-dom"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"

import StudentDashboardLayout from "@/layouts/StudentDashboardLayout"

function ChangePasswordPage() {
  const [currentPassword, setCurrentPassword] =
    useState("")

  const [newPassword, setNewPassword] =
    useState("")

  const [confirmPassword, setConfirmPassword] =
    useState("")

  const [showCurrentPassword, setShowCurrentPassword] =
    useState(false)

  const [showNewPassword, setShowNewPassword] =
    useState(false)

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false)

  const [error, setError] =
    useState("")

  const [success, setSuccess] =
    useState(false)

  const [loading, setLoading] =
    useState(false)

  function validatePassword(
    password: string
  ) {
    return {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
    }
  }

  const passwordRules =
    validatePassword(newPassword)

  const passwordValid =
    passwordRules.length &&
    passwordRules.uppercase &&
    passwordRules.lowercase &&
    passwordRules.number

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    setError("")
    setSuccess(false)

    if (!currentPassword) {
      setError(
        "Please enter your current password."
      )
      return
    }

    if (!passwordValid) {
      setError(
        "New password does not meet the required security rules."
      )
      return
    }

    if (
      newPassword === currentPassword
    ) {
      setError(
        "New password must be different from your current password."
      )
      return
    }

    if (
      newPassword !== confirmPassword
    ) {
      setError(
        "New password and confirm password do not match."
      )
      return
    }

    setLoading(true)

    /*
     * Prototype only.
     *
     * Later:
     *
     * PUT /api/auth/change-password
     *
     * {
     *   currentPassword,
     *   newPassword
     * }
     */

    window.setTimeout(() => {
      setLoading(false)
      setSuccess(true)

      setCurrentPassword("")
      setNewPassword("")
      setConfirmPassword("")
    }, 800)
  }

  return (
    <StudentDashboardLayout>

      <div className="mx-auto max-w-3xl space-y-8">

        {/* Back */}
        <Link
          to="/dashboard/settings"
          className="inline-flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="mr-2 size-4" />

          Back to settings
        </Link>

        {/* Header */}
        <section>

          <Badge
            variant="secondary"
            className="mb-3"
          >
            Security
          </Badge>

          <h1 className="text-3xl font-bold tracking-tight">
            Change Password
          </h1>

          <p className="mt-2 text-muted-foreground">
            Create a strong password to keep your
            student account secure.
          </p>

        </section>

        {/* Security card */}
        <Card>

          <CardHeader>

            <div className="flex items-start gap-3">

              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">

                <ShieldCheck className="size-5 text-primary" />

              </div>

              <div>

                <CardTitle>
                  Update your password
                </CardTitle>

                <p className="mt-1 text-sm text-muted-foreground">
                  Your new password should be unique
                  and difficult to guess.
                </p>

              </div>

            </div>

          </CardHeader>

          <CardContent>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* Current password */}
              <div className="space-y-2">

                <label
                  htmlFor="currentPassword"
                  className="text-sm font-medium"
                >
                  Current password
                </label>

                <div className="relative">

                  <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    id="currentPassword"
                    type={
                      showCurrentPassword
                        ? "text"
                        : "password"
                    }
                    value={currentPassword}
                    onChange={(event) =>
                      setCurrentPassword(
                        event.target.value
                      )
                    }
                    className="pl-10 pr-11"
                    placeholder="Enter current password"
                    autoComplete="current-password"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowCurrentPassword(
                        (value) => !value
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={
                      showCurrentPassword
                        ? "Hide current password"
                        : "Show current password"
                    }
                  >
                    {showCurrentPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>

                </div>

              </div>

              {/* New password */}
              <div className="space-y-2">

                <label
                  htmlFor="newPassword"
                  className="text-sm font-medium"
                >
                  New password
                </label>

                <div className="relative">

                  <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    id="newPassword"
                    type={
                      showNewPassword
                        ? "text"
                        : "password"
                    }
                    value={newPassword}
                    onChange={(event) =>
                      setNewPassword(
                        event.target.value
                      )
                    }
                    className="pl-10 pr-11"
                    placeholder="Enter new password"
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowNewPassword(
                        (value) => !value
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={
                      showNewPassword
                        ? "Hide new password"
                        : "Show new password"
                    }
                  >
                    {showNewPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>

                </div>

                {/* Password rules */}
                <div className="mt-3 rounded-xl bg-muted/50 p-4">

                  <p className="mb-3 text-xs font-medium">
                    Password requirements
                  </p>

                  <div className="grid gap-2 sm:grid-cols-2">

                    <PasswordRule
                      valid={
                        passwordRules.length
                      }
                      text="At least 8 characters"
                    />

                    <PasswordRule
                      valid={
                        passwordRules.uppercase
                      }
                      text="One uppercase letter"
                    />

                    <PasswordRule
                      valid={
                        passwordRules.lowercase
                      }
                      text="One lowercase letter"
                    />

                    <PasswordRule
                      valid={
                        passwordRules.number
                      }
                      text="One number"
                    />

                  </div>

                </div>

              </div>

              {/* Confirm */}
              <div className="space-y-2">

                <label
                  htmlFor="confirmPassword"
                  className="text-sm font-medium"
                >
                  Confirm new password
                </label>

                <div className="relative">

                  <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    id="confirmPassword"
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(
                        event.target.value
                      )
                    }
                    className="pl-10 pr-11"
                    placeholder="Confirm new password"
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        (value) => !value
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>

                </div>

              </div>

              {/* Error */}
              {error && (
                <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                  {error}
                </div>
              )}

              {/* Success */}
              {success && (
                <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-400">

                  <CheckCircle2 className="mt-0.5 size-4 shrink-0" />

                  <div>

                    <p className="font-medium">
                      Password updated successfully.
                    </p>

                    <p className="mt-1 text-xs opacity-80">
                      Your new password will be used
                      the next time you sign in.
                    </p>

                  </div>

                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">

                <Link
                  to="/dashboard/settings"
                  className="inline-flex h-10 items-center justify-center rounded-md border px-4 text-sm font-medium transition-colors hover:bg-muted"
                >
                  Cancel
                </Link>

                <Button
                  type="submit"
                  disabled={loading}
                >
                  {loading
                    ? "Updating..."
                    : "Update password"}
                </Button>

              </div>

            </form>

          </CardContent>

        </Card>

        {/* Security tips */}
        <Card>

          <CardContent className="p-6">

            <div className="flex gap-4">

              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">

                <ShieldCheck className="size-5 text-primary" />

              </div>

              <div>

                <h2 className="font-semibold">
                  Security tips
                </h2>

                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">

                  <li>
                    • Never share your password with anyone.
                  </li>

                  <li>
                    • Avoid using the same password on multiple websites.
                  </li>

                  <li>
                    • Use a combination of letters and numbers.
                  </li>

                </ul>

              </div>

            </div>

          </CardContent>

        </Card>

      </div>

    </StudentDashboardLayout>
  )
}

/*
 * Password rule
 */
interface PasswordRuleProps {
  valid: boolean
  text: string
}

function PasswordRule({
  valid,
  text,
}: PasswordRuleProps) {
  return (
    <div
      className={`flex items-center gap-2 text-xs ${
        valid
          ? "text-emerald-600 dark:text-emerald-400"
          : "text-muted-foreground"
      }`}
    >
      <CheckCircle2
        className={`size-3.5 ${
          valid
            ? "opacity-100"
            : "opacity-30"
        }`}
      />

      {text}
    </div>
  )
}

export default ChangePasswordPage