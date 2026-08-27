import {
  Router,
} from "express"

import {
  enrollCourse,
} from "../controllers/studentController.js"

import {
  authenticateToken,
} from "../middleware/authMiddleware.js"

const router =
  Router()

router.post(
  "/courses/:courseId/enroll",
  authenticateToken,
  enrollCourse
)

export default router