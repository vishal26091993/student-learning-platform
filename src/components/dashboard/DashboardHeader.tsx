import {
  Bell,
  BookOpen,
  ChevronDown,
  GraduationCap,
  LogOut,
  Settings,
  User,
} from "lucide-react"

import {
  useState,
  useRef,
  useEffect,
} from "react"

import { Link, useNavigate } from "react-router-dom"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

import { currentStudent } from "@/data/student"

function DashboardHeader() {
  const navigate = useNavigate()

  const [profileOpen, setProfileOpen] =
    useState(false)

  const dropdownRef =
    useRef<HTMLDivElement>(null)

  /*
   * Close dropdown when clicking outside
   */
  useEffect(() => {
    function handleClickOutside(
      event: MouseEvent
    ) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target as Node
        )
      ) {
        setProfileOpen(false)
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    )

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      )
    }
  }, [])

  /*
   * Student initials
   */
  const initials =
    `${currentStudent.firstName.charAt(0)}${currentStudent.lastName.charAt(0)}`
      .toUpperCase()

  /*
   * Logout
   */
  function handleLogout() {
    /*
     * Later:
     *
     * POST /api/logout
     *
     * Backend session/token will be
     * cleared here.
     */

    sessionStorage.clear()

    navigate("/login")
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">

      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-6">

        {/* Logo */}
        <Link
          to="/dashboard"
          className="flex items-center gap-2"
        >

          <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">

            <GraduationCap className="size-5" />

          </div>

          <div className="hidden sm:block">

            <p className="text-sm font-semibold">
              Learning Platform
            </p>

            <p className="text-xs text-muted-foreground">
              Student Portal
            </p>

          </div>

        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-1 md:flex">

          <Link
            to="/dashboard"
            className="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground"
          >
            Overview
          </Link>

          <Link
            to="/dashboard/courses"
            className="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground"
          >

            <BookOpen className="mr-2 size-4" />

            My Courses

          </Link>

          <Link
            to="/dashboard/exams"
            className="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground"
          >
            Exams
          </Link>

          <Link
            to="/dashboard/certificates"
            className="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground"
          >
            Certificates
          </Link>

        </nav>

        {/* Right */}
        <div className="flex items-center gap-3">

          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="relative rounded-full"
            type="button"
          >

            <Bell className="size-5" />

            {/* Notification indicator */}
            <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-primary" />

          </Button>

          {/* Profile */}
          <div
            ref={dropdownRef}
            className="relative"
          >

            <Button
              variant="ghost"
              type="button"
              onClick={() =>
                setProfileOpen(
                  (previous) =>
                    !previous
                )
              }
         className="flex items-center gap-2 rounded-xl px-2.5 py-1.5 hover:bg-muted"
              aria-expanded={
                profileOpen
              }
              aria-haspopup="menu"
            >

              <Avatar className="size-8">

                <AvatarFallback>
                  {initials}
                </AvatarFallback>

              </Avatar>

              <span className="hidden lg:block">
                {currentStudent.firstName}
              </span>

              <ChevronDown
                className={`hidden size-4 transition-transform lg:block ${
                  profileOpen
                    ? "rotate-180"
                    : ""
                }`}
              />

            </Button>

            {/* Dropdown */}
{profileOpen && (
  <div
    className="
      absolute
      right-0
      top-full
      z-[9999]
      mt-2
      w-[300px]
      overflow-hidden
      rounded-2xl
      border
      border-gray-200
      bg-white
      text-gray-900
      shadow-[0_20px_50px_rgba(0,0,0,0.18)]
      ring-1
      ring-black/5
      dark:border-gray-800
      dark:bg-gray-950
      dark:text-gray-100
    "
    role="menu"
  >

    {/* Student Header */}
    <div className="border-b border-gray-200 bg-gray-50 px-4 py-4 dark:border-gray-800 dark:bg-gray-900">

      <div className="flex items-center gap-3">

        <Avatar className="size-11 shrink-0 border border-gray-200 dark:border-gray-700">

          <AvatarFallback className="bg-gray-100 text-sm font-semibold text-gray-700 dark:bg-gray-800 dark:text-gray-200">
            {initials}
          </AvatarFallback>

        </Avatar>

        <div className="min-w-0">

          <p className="truncate text-sm font-semibold">
            {currentStudent.firstName}{" "}
            {currentStudent.lastName}
          </p>

          <p className="mt-1 truncate text-xs text-gray-500 dark:text-gray-400">
            {currentStudent.email}
          </p>

        </div>

      </div>

    </div>

    {/* Menu Items */}
    <div className="p-2">

      {/* Profile */}
      <Link
        to="/dashboard/profile"
        onClick={() =>
          setProfileOpen(false)
        }
        className="
          group
          flex
          items-center
          gap-3
          rounded-xl
          px-3
          py-3
          text-gray-900
          transition-colors
          hover:bg-gray-100
          dark:text-gray-100
          dark:hover:bg-gray-800
        "
        role="menuitem"
      >

        <div
          className="
            flex
            size-9
            shrink-0
            items-center
            justify-center
            rounded-lg
            bg-gray-100
            text-gray-600
            dark:bg-gray-800
            dark:text-gray-300
          "
        >
          <User className="size-4" />
        </div>

        <div className="min-w-0">

          <p className="text-sm font-medium">
            My Profile
          </p>

          <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
            Personal information
          </p>

        </div>

      </Link>

      {/* Settings */}
      <Link
        to="/dashboard/settings"
        onClick={() =>
          setProfileOpen(false)
        }
        className="
          group
          flex
          items-center
          gap-3
          rounded-xl
          px-3
          py-3
          text-gray-900
          transition-colors
          hover:bg-gray-100
          dark:text-gray-100
          dark:hover:bg-gray-800
        "
        role="menuitem"
      >

        <div
          className="
            flex
            size-9
            shrink-0
            items-center
            justify-center
            rounded-lg
            bg-gray-100
            text-gray-600
            dark:bg-gray-800
            dark:text-gray-300
          "
        >
          <Settings className="size-4" />
        </div>

        <div className="min-w-0">

          <p className="text-sm font-medium">
            Settings
          </p>

          <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
            Preferences & security
          </p>

        </div>

      </Link>

    </div>

    {/* Logout */}
    <div className="border-t border-gray-200 p-2 dark:border-gray-800">

      <button
        type="button"
        onClick={handleLogout}
        className="
          group
          flex
          w-full
          items-center
          gap-3
          rounded-xl
          px-3
          py-3
          text-left
          text-red-600
          transition-colors
          hover:bg-red-50
          dark:text-red-400
          dark:hover:bg-red-950/30
        "
        role="menuitem"
      >

        <div
          className="
            flex
            size-9
            shrink-0
            items-center
            justify-center
            rounded-lg
            bg-red-50
            text-red-600
            dark:bg-red-950/30
            dark:text-red-400
          "
        >
          <LogOut className="size-4" />
        </div>

        <div>

          <p className="text-sm font-medium">
            Logout
          </p>

          <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
            Sign out of your account
          </p>

        </div>

      </button>

    </div>

  </div>
)}

          </div>

        </div>

      </div>

    </header>
  )
}

export default DashboardHeader