import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom"

import PublicLayout from "@/layouts/PublicLayout"

import HomePage from "@/pages/public/HomePage"
import CoursesPage from "@/pages/public/CoursesPage"
import CourseDetailsPage from "@/pages/public/CourseDetailsPage"

import LoginPage from "@/pages/auth/LoginPage"
import RegisterPage from "@/pages/auth/RegisterPage"
import ForgotPasswordPage from "@/pages/auth/ForgotPasswordPage"

import StudentDashboardPage from "@/pages/student/StudentDashboardPage"
import MyCoursesPage from "@/pages/student/MyCoursesPage"
import CourseLearningPage from "@/pages/student/CourseLearningPage"

import ExamOverviewPage from "@/pages/student/ExamOverviewPage"
import ExamVerificationPage from "@/pages/student/ExamVerificationPage"
import ExamStartPage from "@/pages/student/ExamStartPage"
import ExamResultPage from "@/pages/student/ExamResultPage"
import ExamsPage from "@/pages/student/ExamsPage"

import CertificatesPage from "@/pages/student/CertificatesPage"
import CertificateDetailsPage from "@/pages/student/CertificateDetailsPage"

import ProfilePage from "@/pages/student/ProfilePage"
import SettingsPage from "@/pages/student/SettingsPage"
import ChangePasswordPage from "@/pages/student/ChangePasswordPage"


function AppRoutes() {

  return (
    <BrowserRouter>

      <Routes>

        {/* =================================================
            Public Pages
        ================================================= */}

        <Route element={<PublicLayout />}>

          <Route
            path="/"
            element={<HomePage />}
          />

          <Route
            path="/courses"
            element={<CoursesPage />}
          />

          <Route
            path="/courses/:slug"
            element={<CourseDetailsPage />}
          />

          <Route
            path="/login"
            element={<LoginPage />}
          />

          <Route
            path="/register"
            element={<RegisterPage />}
          />

          <Route
            path="/forgot-password"
            element={<ForgotPasswordPage />}
          />

        </Route>


        {/* =================================================
            Student Dashboard
        ================================================= */}

        <Route
          path="/dashboard"
          element={<StudentDashboardPage />}
        />

        <Route
          path="/dashboard/courses"
          element={<MyCoursesPage />}
        />


        {/* =================================================
            Student Course Learning
        ================================================= */}

        <Route
          path="/learn/:slug"
          element={<CourseLearningPage />}
        />


        {/* =================================================
            Exams
        ================================================= */}

        <Route
          path="/dashboard/exams"
          element={<ExamsPage />}
        />

        <Route
          path="/exam/:examId"
          element={<ExamOverviewPage />}
        />

        <Route
          path="/exam/:examId/verification"
          element={<ExamVerificationPage />}
        />

        <Route
          path="/exam/:examId/start"
          element={<ExamStartPage />}
        />

        <Route
          path="/exam/:examId/result"
          element={<ExamResultPage />}
        />


        {/* =================================================
            Certificates
        ================================================= */}

        <Route
          path="/dashboard/certificates"
          element={<CertificatesPage />}
        />

        <Route
          path="/dashboard/certificates/:certificateId"
          element={<CertificateDetailsPage />}
        />


        {/* =================================================
            Profile / Settings
        ================================================= */}

        <Route
          path="/dashboard/profile"
          element={<ProfilePage />}
        />

        <Route
          path="/dashboard/settings"
          element={<SettingsPage />}
        />

        <Route
          path="/dashboard/settings/security"
          element={<ChangePasswordPage />}
        />

      </Routes>

    </BrowserRouter>
  )
}


export default AppRoutes