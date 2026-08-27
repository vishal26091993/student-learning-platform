import {
  Response,
} from "express"

import pool from "../config/database.js"

import {
  AuthRequest,
} from "../middleware/authMiddleware.js"


export async function enrollCourse(
  req: AuthRequest,
  res: Response
) {
  try {

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      })
    }

    if (req.user.role !== "student") {
      return res.status(403).json({
        success: false,
        message: "Only students can enroll in courses.",
      })
    }

    const courseId = Number(
      req.params.courseId
    )

    if (
      !Number.isInteger(courseId) ||
      courseId <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID.",
      })
    }

    /*
     * Find student record using
     * authenticated user ID.
     */
    const [studentRows] =
      await pool.query(
        `
          SELECT id
          FROM students
          WHERE user_id = ?
          LIMIT 1
        `,
        [req.user.userId]
      )

    const students =
      studentRows as Array<{
        id: number
      }>

    if (students.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Student profile not found.",
      })
    }

    const studentId =
      students[0].id

    /*
     * Check course
     */
    const [courseRows] =
      await pool.query(
        `
          SELECT
            id,
            title,
            slug,
            status
          FROM courses
          WHERE id = ?
          LIMIT 1
        `,
        [courseId]
      )

    const courses =
      courseRows as Array<{
        id: number
        title: string
        slug: string
        status: string
      }>

    if (courses.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Course not found.",
      })
    }

    const course =
      courses[0]

    if (course.status !== "published") {
      return res.status(400).json({
        success: false,
        message: "This course is not available for enrollment.",
      })
    }

    /*
     * Check existing enrollment
     */
    const [existingRows] =
      await pool.query(
        `
          SELECT
            id,
            status,
            enrolled_at,
            completed_at
          FROM student_courses
          WHERE student_id = ?
            AND course_id = ?
          LIMIT 1
        `,
        [
          studentId,
          courseId,
        ]
      )

    const existing =
      existingRows as Array<{
        id: number
        status:
          | "active"
          | "completed"
          | "cancelled"
        enrolled_at: Date
        completed_at: Date | null
      }>

    if (existing.length > 0) {

      const enrollment =
        existing[0]

      if (
        enrollment.status ===
        "active"
      ) {
        return res.status(409).json({
          success: false,
          message:
            "You are already enrolled in this course.",
          data: {
            enrollmentId:
              enrollment.id,
            courseId,
            status:
              enrollment.status,
            enrolledAt:
              enrollment.enrolled_at,
          },
        })
      }

      if (
        enrollment.status ===
        "completed"
      ) {
        return res.status(409).json({
          success: false,
          message:
            "You have already completed this course.",
          data: {
            enrollmentId:
              enrollment.id,
            courseId,
            status:
              enrollment.status,
            enrolledAt:
              enrollment.enrolled_at,
            completedAt:
              enrollment.completed_at,
          },
        })
      }

      /*
       * If previous enrollment was
       * cancelled, reactivate it.
       */
      if (
        enrollment.status ===
        "cancelled"
      ) {

        await pool.query(
          `
            UPDATE student_courses
            SET
              status = 'active',
              enrolled_at = CURRENT_TIMESTAMP,
              completed_at = NULL
            WHERE id = ?
          `,
          [enrollment.id]
        )

        return res.json({
          success: true,
          message:
            "Course enrollment reactivated successfully.",
          data: {
            enrollmentId:
              enrollment.id,
            courseId,
            status: "active",
          },
        })
      }
    }

    /*
     * Create enrollment
     */
    const [result] =
      await pool.query(
        `
          INSERT INTO student_courses
          (
            student_id,
            course_id,
            status
          )
          VALUES (?, ?, 'active')
        `,
        [
          studentId,
          courseId,
        ]
      )

    const insertResult =
      result as {
        insertId: number
      }

    return res.status(201).json({
      success: true,
      message:
        "Course enrolled successfully.",
      data: {
        enrollmentId:
          insertResult.insertId,
        studentId,
        courseId,
        course: {
          id: course.id,
          title: course.title,
          slug: course.slug,
        },
        status: "active",
      },
    })

  } catch (error) {

    console.error(
      "Error enrolling course:",
      error
    )

    return res.status(500).json({
      success: false,
      message:
        "Unable to enroll in course.",
    })
  }
}