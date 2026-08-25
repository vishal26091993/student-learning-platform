import {
  Camera,
  CheckCircle2,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react"

import {
  useState,
} from "react"

import {
  Link,
} from "react-router-dom"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"

import {
  currentStudent,
} from "@/data/student"

import StudentDashboardLayout from "@/layouts/StudentDashboardLayout"

function ProfilePage() {
  const [firstName, setFirstName] =
    useState(currentStudent.firstName)

  const [lastName, setLastName] =
    useState(currentStudent.lastName)

  const [email, setEmail] =
    useState(currentStudent.email)

  const [mobile, setMobile] =
    useState(currentStudent.mobile)

  const [saved, setSaved] =
    useState(false)

  function handleSave() {
    /*
     * Prototype only.
     *
     * Later:
     *
     * PUT /api/student/profile
     *
     * {
     *   firstName,
     *   lastName,
     *   email,
     *   mobile
     * }
     */

    console.log({
      firstName,
      lastName,
      email,
      mobile,
    })

    setSaved(true)

    window.setTimeout(() => {
      setSaved(false)
    }, 2500)
  }

  const initials =
    `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()

  return (
    <StudentDashboardLayout>

      <div className="mx-auto max-w-5xl space-y-8">

        {/* Header */}
        <section>

          <Badge
            variant="secondary"
            className="mb-3"
          >
            Account
          </Badge>

          <h1 className="text-3xl font-bold tracking-tight">
            My Profile
          </h1>

          <p className="mt-2 text-muted-foreground">
            Manage your personal information and account details.
          </p>

        </section>

        {/* Profile */}
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">

          {/* Profile Card */}
          <Card className="h-fit">

            <CardContent className="flex flex-col items-center p-6 text-center">

              {/* Avatar */}
              <div className="relative">

                {currentStudent.profileImage ? (

                  <img
                    src={currentStudent.profileImage}
                    alt={`${firstName} ${lastName}`}
                    className="size-28 rounded-full object-cover"
                  />

                ) : (

                  <div className="flex size-28 items-center justify-center rounded-full bg-primary/10 text-3xl font-bold text-primary">
                    {initials}
                  </div>

                )}

                <button
                  type="button"
                  className="absolute bottom-0 right-0 flex size-9 items-center justify-center rounded-full border bg-background shadow-sm transition-colors hover:bg-muted"
                  title="Change profile photo"
                >
                  <Camera className="size-4" />
                </button>

              </div>

              <h2 className="mt-5 text-lg font-semibold">
                {firstName} {lastName}
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                {email}
              </p>

              <Badge
                variant="secondary"
                className="mt-4"
              >
                Student
              </Badge>

              <div className="mt-6 w-full border-t pt-5">

                <div className="flex items-center gap-3 text-left">

                  <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-950/40">

                    <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400" />

                  </div>

                  <div>

                    <p className="text-sm font-medium">
                      Account verified
                    </p>

                    <p className="text-xs text-muted-foreground">
                      Your account is active
                    </p>

                  </div>

                </div>

              </div>

            </CardContent>

          </Card>

          {/* Personal Information */}
          <Card>

            <CardHeader>

              <CardTitle>
                Personal information
              </CardTitle>

              <p className="text-sm text-muted-foreground">
                Update your basic account information.
              </p>

            </CardHeader>

            <CardContent className="space-y-6">

              {/* First / Last */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div className="space-y-2">

                  <label
                    htmlFor="firstName"
                    className="text-sm font-medium"
                  >
                    First name
                  </label>

                  <div className="relative">

                    <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                      id="firstName"
                      value={firstName}
                      onChange={(event) =>
                        setFirstName(
                          event.target.value
                        )
                      }
                      className="pl-10"
                      placeholder="First name"
                    />

                  </div>

                </div>

                <div className="space-y-2">

                  <label
                    htmlFor="lastName"
                    className="text-sm font-medium"
                  >
                    Last name
                  </label>

                  <div className="relative">

                    <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                      id="lastName"
                      value={lastName}
                      onChange={(event) =>
                        setLastName(
                          event.target.value
                        )
                      }
                      className="pl-10"
                      placeholder="Last name"
                    />

                  </div>

                </div>

              </div>

              {/* Email */}
              <div className="space-y-2">

                <label
                  htmlFor="email"
                  className="text-sm font-medium"
                >
                  Email address
                </label>

                <div className="relative">

                  <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) =>
                      setEmail(
                        event.target.value
                      )
                    }
                    className="pl-10 pr-24"
                    placeholder="student@example.com"
                  />

                  {currentStudent.emailVerified && (
                    <span className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1 text-xs font-medium text-emerald-600">

                      <CheckCircle2 className="size-3.5" />

                      Verified

                    </span>
                  )}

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

                  <Phone className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    id="mobile"
                    type="tel"
                    value={mobile}
                    onChange={(event) =>
                      setMobile(
                        event.target.value
                      )
                    }
                    className="pl-10 pr-24"
                    placeholder="+91 9876543210"
                  />

                  {currentStudent.mobileVerified && (
                    <span className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1 text-xs font-medium text-emerald-600">

                      <CheckCircle2 className="size-3.5" />

                      Verified

                    </span>
                  )}

                </div>

              </div>

              {/* Save */}
              <div className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">

                <div>

                  {saved && (
                    <p className="flex items-center gap-2 text-sm font-medium text-emerald-600">

                      <CheckCircle2 className="size-4" />

                      Profile changes saved successfully.

                    </p>
                  )}

                </div>

                <Button
                  type="button"
                  onClick={handleSave}
                >
                  Save changes
                </Button>

              </div>

            </CardContent>

          </Card>

        </div>

        {/* Security */}
        <Card>

          <CardHeader>

            <CardTitle>
              Account security
            </CardTitle>

            <p className="text-sm text-muted-foreground">
              Manage your password and account security settings.
            </p>

          </CardHeader>

          <CardContent>

            <div className="flex flex-col gap-4 rounded-xl border p-5 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex items-center gap-4">

                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">

                  <ShieldCheck className="size-5 text-primary" />

                </div>

                <div>

                  <p className="font-medium">
                    Password
                  </p>

                  <p className="text-sm text-muted-foreground">
                    Keep your account protected with a strong password.
                  </p>

                </div>

              </div>

              <Link to="/dashboard/settings/security">

                <Button variant="outline">
                  Change password
                </Button>

              </Link>

            </div>

          </CardContent>

        </Card>

      </div>

    </StudentDashboardLayout>
  )
}

export default ProfilePage