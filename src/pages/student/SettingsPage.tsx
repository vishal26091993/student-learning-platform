import {
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Globe,
  Lock,
  Mail,
  Moon,
  Palette,
  ShieldCheck,
  Sun,
} from "lucide-react"

import {
  useEffect,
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

import StudentDashboardLayout from "@/layouts/StudentDashboardLayout"

type Appearance =
  | "light"
  | "dark"
  | "system"

interface SettingsState {
  emailNotifications: boolean
  examReminders: boolean
  courseNotifications: boolean
  language: string
  appearance: Appearance
}

const defaultSettings: SettingsState = {
  emailNotifications: true,
  examReminders: true,
  courseNotifications: true,
  language: "English",
  appearance: "system",
}

const SETTINGS_STORAGE_KEY =
  "student-platform-settings"

function SettingsPage() {
  const [settings, setSettings] =
    useState<SettingsState>(() => {
      try {
        const stored =
          localStorage.getItem(
            SETTINGS_STORAGE_KEY
          )

        if (!stored) {
          return defaultSettings
        }

        return {
          ...defaultSettings,
          ...JSON.parse(stored),
        }
      } catch {
        return defaultSettings
      }
    })

  const [saved, setSaved] =
    useState(false)

  /*
   * Apply appearance
   */
  useEffect(() => {
    const root =
      document.documentElement

    if (
      settings.appearance ===
      "dark"
    ) {
      root.classList.add("dark")
      return
    }

    if (
      settings.appearance ===
      "light"
    ) {
      root.classList.remove("dark")
      return
    }

    /*
     * System preference
     */
    const mediaQuery =
      window.matchMedia(
        "(prefers-color-scheme: dark)"
      )

    if (mediaQuery.matches) {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
  }, [settings.appearance])

  /*
   * Update boolean setting
   */
  function updateBooleanSetting(
    key:
      | "emailNotifications"
      | "examReminders"
      | "courseNotifications"
  ) {
    setSettings(
      (previous) => ({
        ...previous,
        [key]: !previous[key],
      })
    )

    setSaved(false)
  }

  /*
   * Update appearance
   */
  function updateAppearance(
    appearance: Appearance
  ) {
    setSettings(
      (previous) => ({
        ...previous,
        appearance,
      })
    )

    setSaved(false)
  }

  /*
   * Update language
   */
  function updateLanguage(
    language: string
  ) {
    setSettings(
      (previous) => ({
        ...previous,
        language,
      })
    )

    setSaved(false)
  }

  /*
   * Save settings
   */
  function handleSave() {
    localStorage.setItem(
      SETTINGS_STORAGE_KEY,
      JSON.stringify(settings)
    )

    setSaved(true)

    window.setTimeout(() => {
      setSaved(false)
    }, 3000)
  }

  return (
    <StudentDashboardLayout>

      <div className="mx-auto max-w-5xl space-y-8">

        {/* Header */}
        <section>

          <Badge
            variant="secondary"
            className="mb-3"
          >
            Account Settings
          </Badge>

          <h1 className="text-3xl font-bold tracking-tight">
            Settings
          </h1>

          <p className="mt-2 text-muted-foreground">
            Manage your learning preferences,
            notifications and account security.
          </p>

        </section>

        {/* Preferences */}
        <Card>

          <CardHeader>

            <div className="flex items-start gap-3">

              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">

                <Palette className="size-5 text-primary" />

              </div>

              <div>

                <CardTitle>
                  Preferences
                </CardTitle>

                <p className="mt-1 text-sm text-muted-foreground">
                  Customize how the learning platform
                  works for you.
                </p>

              </div>

            </div>

          </CardHeader>

          <CardContent className="space-y-6">

            {/* Language */}
            <div className="flex flex-col gap-4 rounded-xl border p-5 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex items-start gap-4">

                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">

                  <Globe className="size-5 text-muted-foreground" />

                </div>

                <div>

                  <p className="font-medium">
                    Language
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Choose your preferred platform language.
                  </p>

                </div>

              </div>

              <select
                value={settings.language}
                onChange={(event) =>
                  updateLanguage(
                    event.target.value
                  )
                }
                className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 sm:w-44"
              >
                <option value="English">
                  English
                </option>

                <option value="Marathi">
                  Marathi
                </option>

                <option value="Hindi">
                  Hindi
                </option>
              </select>

            </div>

            {/* Appearance */}
            <div className="rounded-xl border p-5">

              <div className="flex items-start gap-4">

                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">

                  <Moon className="size-5 text-muted-foreground" />

                </div>

                <div>

                  <p className="font-medium">
                    Appearance
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Choose how the platform should look.
                  </p>

                </div>

              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">

                {/* Light */}
                <button
                  type="button"
                  onClick={() =>
                    updateAppearance(
                      "light"
                    )
                  }
                  className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-colors ${
                    settings.appearance ===
                    "light"
                      ? "border-primary bg-primary/5"
                      : "hover:bg-muted"
                  }`}
                >

                  <Sun className="size-5" />

                  <div>

                    <p className="text-sm font-medium">
                      Light
                    </p>

                    <p className="text-xs text-muted-foreground">
                      Bright interface
                    </p>

                  </div>

                </button>

                {/* Dark */}
                <button
                  type="button"
                  onClick={() =>
                    updateAppearance(
                      "dark"
                    )
                  }
                  className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-colors ${
                    settings.appearance ===
                    "dark"
                      ? "border-primary bg-primary/5"
                      : "hover:bg-muted"
                  }`}
                >

                  <Moon className="size-5" />

                  <div>

                    <p className="text-sm font-medium">
                      Dark
                    </p>

                    <p className="text-xs text-muted-foreground">
                      Dark interface
                    </p>

                  </div>

                </button>

                {/* System */}
                <button
                  type="button"
                  onClick={() =>
                    updateAppearance(
                      "system"
                    )
                  }
                  className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-colors ${
                    settings.appearance ===
                    "system"
                      ? "border-primary bg-primary/5"
                      : "hover:bg-muted"
                  }`}
                >

                  <Palette className="size-5" />

                  <div>

                    <p className="text-sm font-medium">
                      System
                    </p>

                    <p className="text-xs text-muted-foreground">
                      Use device setting
                    </p>

                  </div>

                </button>

              </div>

            </div>

          </CardContent>

        </Card>

        {/* Notifications */}
        <Card>

          <CardHeader>

            <div className="flex items-start gap-3">

              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">

                <Bell className="size-5 text-primary" />

              </div>

              <div>

                <CardTitle>
                  Notifications
                </CardTitle>

                <p className="mt-1 text-sm text-muted-foreground">
                  Control which notifications you receive.
                </p>

              </div>

            </div>

          </CardHeader>

          <CardContent className="space-y-3">

            {/* Email */}
            <NotificationRow
              icon={
                <Mail className="size-5" />
              }
              title="Email notifications"
              description="Receive important updates and account notifications."
              enabled={
                settings.emailNotifications
              }
              onToggle={() =>
                updateBooleanSetting(
                  "emailNotifications"
                )
              }
            />

            {/* Exam */}
            <NotificationRow
              icon={
                <Bell className="size-5" />
              }
              title="Exam reminders"
              description="Get reminders about upcoming examinations."
              enabled={
                settings.examReminders
              }
              onToggle={() =>
                updateBooleanSetting(
                  "examReminders"
                )
              }
            />

            {/* Course */}
            <NotificationRow
              icon={
                <BookOpen className="size-5" />
              }
              title="Course updates"
              description="Receive updates about your enrolled courses."
              enabled={
                settings.courseNotifications
              }
              onToggle={() =>
                updateBooleanSetting(
                  "courseNotifications"
                )
              }
            />

          </CardContent>

        </Card>

        {/* Security */}
        <Card>

          <CardHeader>

            <div className="flex items-start gap-3">

              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">

                <ShieldCheck className="size-5 text-primary" />

              </div>

              <div>

                <CardTitle>
                  Security
                </CardTitle>

                <p className="mt-1 text-sm text-muted-foreground">
                  Manage your password and account protection.
                </p>

              </div>

            </div>

          </CardHeader>

          <CardContent className="space-y-3">

            {/* Password */}
            <Link
              to="/dashboard/settings/security"
              className="group flex items-center justify-between rounded-xl border p-5 transition-colors hover:bg-muted"
            >

              <div className="flex items-center gap-4">

                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">

                  <Lock className="size-5 text-muted-foreground" />

                </div>

                <div>

                  <p className="font-medium">
                    Change password
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Update your account password.
                  </p>

                </div>

              </div>

              <ChevronRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1" />

            </Link>

            {/* Verification */}
            <div className="flex items-center justify-between rounded-xl border p-5">

              <div className="flex items-center gap-4">

                <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-950/40">

                  <ShieldCheck className="size-5 text-emerald-600 dark:text-emerald-400" />

                </div>

                <div>

                  <p className="font-medium">
                    Account verification
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Your student account is verified.
                  </p>

                </div>

              </div>

              <Badge className="bg-emerald-600 hover:bg-emerald-600">

                <CheckCircle2 className="mr-1 size-3" />

                Verified

              </Badge>

            </div>

          </CardContent>

        </Card>

        {/* Save */}
        <div className="flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">

          <div>

            {saved && (
              <p className="flex items-center gap-2 text-sm font-medium text-emerald-600">

                <CheckCircle2 className="size-4" />

                Settings saved successfully.

              </p>
            )}

          </div>

          <Button
            type="button"
            onClick={handleSave}
          >
            Save preferences
          </Button>

        </div>

      </div>

    </StudentDashboardLayout>
  )
}

/*
 * Notification row
 */
interface NotificationRowProps {
  icon: React.ReactNode
  title: string
  description: string
  enabled: boolean
  onToggle: () => void
}

function NotificationRow({
  icon,
  title,
  description,
  enabled,
  onToggle,
}: NotificationRowProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border p-5 sm:flex-row sm:items-center sm:justify-between">

      <div className="flex items-center gap-4">

        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">

          {icon}

        </div>

        <div>

          <p className="font-medium">
            {title}
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            {description}
          </p>

        </div>

      </div>

      {/* Toggle */}
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={onToggle}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
          enabled
            ? "bg-primary"
            : "bg-muted-foreground/30"
        }`}
      >

        <span
          className={`inline-block size-4 rounded-full bg-white shadow-sm transition-transform ${
            enabled
              ? "translate-x-6"
              : "translate-x-1"
          }`}
        />

      </button>

    </div>
  )
}

export default SettingsPage