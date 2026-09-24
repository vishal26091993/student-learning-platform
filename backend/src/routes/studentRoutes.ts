import {
  Router,
} from "express"

import {
  enrollCourse,
  getMyCourses,
  getMyCourseDetails,
  updateMaterialProgress,
  getCourseProgress,
} from "../controllers/studentController.js"

import {
  authenticateToken,
} from "../middleware/authMiddleware.js"


const router =
  Router()


router.get(
  "/courses",
  authenticateToken,
  getMyCourses
)


router.get(
  "/courses/:courseId",
  authenticateToken,
  getMyCourseDetails
)


router.get(
  "/courses/:courseId/progress",
  authenticateToken,
  getCourseProgress
)


router.post(
  "/materials/:materialId/progress",
  authenticateToken,
  updateMaterialProgress
)


router.post(
  "/courses/:courseId/enroll",
  authenticateToken,
  enrollCourse
)


export default router