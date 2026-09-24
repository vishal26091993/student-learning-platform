import { Router } from "express"

import {
  createExam,
  addQuestion,
  addOption,
  publishExam,
  getExam,
  getCourseExams,
  startExam,
  submitExam,
  getExamAttempts,
} from "../controllers/examController.js"

import {
  authenticateToken,
} from "../middleware/authMiddleware.js"


const router =
  Router()


/*
 * ---------------------------------------------------------
 * Admin / General Exam APIs
 * ---------------------------------------------------------
 */

router.post(
  "/",
  authenticateToken,
  createExam
)


router.get(
  "/course/:courseId",
  authenticateToken,
  getCourseExams
)


router.get(
  "/:examId",
  authenticateToken,
  getExam
)


router.post(
  "/:examId/questions",
  authenticateToken,
  addQuestion
)


router.post(
  "/questions/:questionId/options",
  authenticateToken,
  addOption
)


router.patch(
  "/:examId/publish",
  authenticateToken,
  publishExam
)


/*
 * ---------------------------------------------------------
 * Student Exam APIs
 * ---------------------------------------------------------
 */

router.post(
  "/:examId/start",
  authenticateToken,
  startExam
)


router.post(
  "/attempts/:attemptId/submit",
  authenticateToken,
  submitExam
)


router.get(
  "/:examId/attempts",
  authenticateToken,
  getExamAttempts
)


export default router