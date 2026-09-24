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


/*
 * Get student's enrolled courses
 */
export async function getMyCourses(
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
        message: "Only students can access enrolled courses.",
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
     * Get enrolled courses
     */
    const [courseRows] =
      await pool.query(
        `
          SELECT
            sc.id AS enrollment_id,
            sc.course_id,
            sc.enrolled_at,
            sc.completed_at,
            sc.status AS enrollment_status,

            c.title,
            c.slug,
            c.short_description,
            c.description,
            c.category,
            c.level,
            c.duration,
            c.thumbnail,
            c.status AS course_status,
            c.exam_available

          FROM student_courses sc

          INNER JOIN courses c
            ON c.id = sc.course_id

          WHERE sc.student_id = ?
            AND sc.status IN (
              'active',
              'completed'
            )

          ORDER BY sc.enrolled_at DESC
        `,
        [studentId]
      )

    const courses =
      courseRows as Array<{
        enrollment_id: number
        course_id: number
        enrolled_at: Date
        completed_at: Date | null
        enrollment_status:
          | "active"
          | "completed"
        title: string
        slug: string
        short_description: string | null
        description: string | null
        category: string | null
        level:
          | "Beginner"
          | "Intermediate"
          | "Advanced"
        duration: string | null
        thumbnail: string | null
        course_status:
          | "draft"
          | "published"
          | "archived"
        exam_available: number
      }>

    const formattedCourses =
      courses.map((course) => ({
        enrollmentId:
          course.enrollment_id,

        courseId:
          course.course_id,

        enrolledAt:
          course.enrolled_at,

        completedAt:
          course.completed_at,

        status:
          course.enrollment_status,

        course: {
          id:
            course.course_id,

          title:
            course.title,

          slug:
            course.slug,

          shortDescription:
            course.short_description,

          description:
            course.description,

          category:
            course.category,

          level:
            course.level,

          duration:
            course.duration,

          thumbnail:
            course.thumbnail,

          status:
            course.course_status,

          examAvailable:
            Boolean(
              course.exam_available
            ),
        },
      }))

    return res.status(200).json({
      success: true,
      data: formattedCourses,
    })

  } catch (error) {

    console.error(
      "Error fetching my courses:",
      error
    )

    return res.status(500).json({
      success: false,
      message:
        "Unable to fetch enrolled courses.",
    })
  }
}


export async function getMyCourseDetails(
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
        message: "Only students can access course details.",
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
     * Find student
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
     * Check student enrollment
     */
    const [enrollmentRows] =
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

    const enrollments =
      enrollmentRows as Array<{
        id: number
        status:
          | "active"
          | "completed"
          | "cancelled"
        enrolled_at: Date
        completed_at: Date | null
      }>

    if (enrollments.length === 0) {
      return res.status(403).json({
        success: false,
        message: "You are not enrolled in this course.",
      })
    }

    const enrollment =
      enrollments[0]

    if (
      enrollment.status ===
      "cancelled"
    ) {
      return res.status(403).json({
        success: false,
        message: "Your enrollment for this course is cancelled.",
      })
    }

    /*
     * Get course details
     */
    const [courseRows] =
      await pool.query(
        `
          SELECT
            id,
            title,
            slug,
            short_description,
            description,
            category,
            level,
            duration,
            thumbnail,
            status,
            exam_available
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
        short_description: string | null
        description: string | null
        category: string | null
        level:
          | "Beginner"
          | "Intermediate"
          | "Advanced"
        duration: string | null
        thumbnail: string | null
        status:
          | "draft"
          | "published"
          | "archived"
        exam_available: number
      }>

    if (courses.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Course not found.",
      })
    }

    const course =
      courses[0]

    /*
     * Get topics
     */
    const [topicRows] =
      await pool.query(
        `
          SELECT
            id,
            title,
            description,
            duration,
            sort_order,
            status
          FROM course_topics
          WHERE course_id = ?
            AND status = 'active'
          ORDER BY sort_order ASC, id ASC
        `,
        [courseId]
      )

    const topics =
      topicRows as Array<{
        id: number
        title: string
        description: string | null
        duration: string | null
        sort_order: number
        status: string
      }>

    /*
     * Get materials
     */
    const topicIds =
      topics.map(
        (topic) => topic.id
      )

    let materials: Array<{
      id: number
      topic_id: number
      title: string
      type: "video" | "pdf"
      url: string
      duration: string | null
      sort_order: number
      status: string
    }> = []

    if (topicIds.length > 0) {

      const placeholders =
        topicIds
          .map(() => "?")
          .join(",")

      const [materialRows] =
        await pool.query(
          `
            SELECT
              id,
              topic_id,
              title,
              type,
              url,
              duration,
              sort_order,
              status
            FROM course_materials
            WHERE topic_id IN (${placeholders})
              AND status = 'active'
            ORDER BY sort_order ASC, id ASC
          `,
          topicIds
        )

      materials =
        materialRows as Array<{
          id: number
          topic_id: number
          title: string
          type: "video" | "pdf"
          url: string
          duration: string | null
          sort_order: number
          status: string
        }>
    }

    /*
     * Group materials under topics
     */
    const formattedTopics =
      topics.map((topic) => ({
        id: topic.id,
        title: topic.title,
        description: topic.description,
        duration: topic.duration,
        sortOrder: topic.sort_order,

        materials:
          materials
            .filter(
              (material) =>
                material.topic_id ===
                topic.id
            )
            .map((material) => ({
              id: material.id,
              title: material.title,
              type: material.type,
              url: material.url,
              duration: material.duration,
              sortOrder: material.sort_order,
            })),
      }))

    return res.status(200).json({
      success: true,

      data: {
        enrollment: {
          enrollmentId:
            enrollment.id,
          status:
            enrollment.status,
          enrolledAt:
            enrollment.enrolled_at,
          completedAt:
            enrollment.completed_at,
        },

        course: {
          id: course.id,
          title: course.title,
          slug: course.slug,
          shortDescription:
            course.short_description,
          description:
            course.description,
          category:
            course.category,
          level:
            course.level,
          duration:
            course.duration,
          thumbnail:
            course.thumbnail,
          status:
            course.status,
          examAvailable:
            Boolean(
              course.exam_available
            ),
        },

        topics:
          formattedTopics,
      },
    })

  } catch (error) {

    console.error(
      "Error fetching course details:",
      error
    )

    return res.status(500).json({
      success: false,
      message:
        "Unable to fetch course details.",
    })
  }
}


export async function updateMaterialProgress(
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
        message: "Only students can update material progress.",
      })
    }

    const materialId = Number(
      req.params.materialId
    )

    if (
      !Number.isInteger(materialId) ||
      materialId <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid material ID.",
      })
    }

    const completed =
      req.body.completed === true ||
      req.body.completed === 1

    const lastPositionSeconds =
      Number(
        req.body.lastPositionSeconds || 0
      )

    if (
      !Number.isFinite(
        lastPositionSeconds
      ) ||
      lastPositionSeconds < 0
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid last position.",
      })
    }

    /*
     * Find student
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
        message:
          "Student profile not found.",
      })
    }

    const studentId =
      students[0].id

    /*
     * Check material and get course
     */
    const [materialRows] =
      await pool.query(
        `
          SELECT
            cm.id,
            cm.topic_id,
            cm.title,
            cm.type,
            cm.url,
            cm.duration,
            cm.status,
            ct.course_id
          FROM course_materials cm
          INNER JOIN course_topics ct
            ON ct.id = cm.topic_id
          WHERE cm.id = ?
          LIMIT 1
        `,
        [materialId]
      )

    const materials =
      materialRows as Array<{
        id: number
        topic_id: number
        title: string
        type: "video" | "pdf"
        url: string | null
        duration: string | null
        status: string
        course_id: number
      }>

    if (materials.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Material not found.",
      })
    }

    const material =
      materials[0]

    if (material.status !== "active") {
      return res.status(400).json({
        success: false,
        message:
          "This material is not available.",
      })
    }

    /*
     * Check student enrollment
     */
    const [enrollmentRows] =
      await pool.query(
        `
          SELECT
            id,
            status
          FROM student_courses
          WHERE student_id = ?
            AND course_id = ?
          LIMIT 1
        `,
        [
          studentId,
          material.course_id,
        ]
      )

    const enrollments =
      enrollmentRows as Array<{
        id: number
        status:
          | "active"
          | "completed"
          | "cancelled"
      }>

    if (enrollments.length === 0) {
      return res.status(403).json({
        success: false,
        message:
          "You are not enrolled in this course.",
      })
    }

    if (
      enrollments[0].status ===
      "cancelled"
    ) {
      return res.status(403).json({
        success: false,
        message:
          "Your enrollment for this course is cancelled.",
      })
    }

    /*
     * Check existing progress
     */
    const [progressRows] =
      await pool.query(
        `
          SELECT
            id,
            completed,
            completed_at,
            last_position_seconds
          FROM student_material_progress
          WHERE student_id = ?
            AND material_id = ?
          LIMIT 1
        `,
        [
          studentId,
          materialId,
        ]
      )

    const progress =
      progressRows as Array<{
        id: number
        completed: number
        completed_at: Date | null
        last_position_seconds: number
      }>

    /*
     * Update existing progress
     */
    if (progress.length > 0) {

      const progressId =
        progress[0].id

      await pool.query(
        `
          UPDATE student_material_progress
          SET
            completed = ?,
            completed_at = ?,
            last_position_seconds = ?,
            updated_at = CURRENT_TIMESTAMP
          WHERE id = ?
        `,
        [
          completed ? 1 : 0,
          completed
            ? new Date()
            : null,
          lastPositionSeconds,
          progressId,
        ]
      )

      return res.status(200).json({
        success: true,
        message:
          "Material progress updated successfully.",
        data: {
          progressId,
          materialId,
          completed,
          completedAt:
            completed
              ? new Date()
              : null,
          lastPositionSeconds,
        },
      })
    }

    /*
     * Create progress
     */
    const [result] =
      await pool.query(
        `
          INSERT INTO student_material_progress
          (
            student_id,
            material_id,
            completed,
            completed_at,
            last_position_seconds
          )
          VALUES (?, ?, ?, ?, ?)
        `,
        [
          studentId,
          materialId,
          completed ? 1 : 0,
          completed
            ? new Date()
            : null,
          lastPositionSeconds,
        ]
      )

    const insertResult =
      result as {
        insertId: number
      }

    return res.status(201).json({
      success: true,
      message:
        "Material progress saved successfully.",
      data: {
        progressId:
          insertResult.insertId,
        materialId,
        completed,
        completedAt:
          completed
            ? new Date()
            : null,
        lastPositionSeconds,
      },
    })

  } catch (error) {

    console.error(
      "Error updating material progress:",
      error
    )

    return res.status(500).json({
      success: false,
      message:
        "Unable to update material progress.",
    })
  }
}


/*
 * Get course progress
 */
export async function getCourseProgress(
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
        message: "Only students can access course progress.",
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
     * Find student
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
     * Check enrollment
     */
    const [enrollmentRows] =
      await pool.query(
        `
          SELECT
            id,
            status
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

    const enrollments =
      enrollmentRows as Array<{
        id: number
        status:
          | "active"
          | "completed"
          | "cancelled"
      }>

    if (enrollments.length === 0) {
      return res.status(403).json({
        success: false,
        message: "You are not enrolled in this course.",
      })
    }

    if (
      enrollments[0].status ===
      "cancelled"
    ) {
      return res.status(403).json({
        success: false,
        message: "Your enrollment for this course is cancelled.",
      })
    }

    /*
     * Get all course materials
     * with student's progress
     */
    const [materialRows] =
      await pool.query(
        `
          SELECT
            cm.id AS material_id,
            cm.topic_id,
            cm.title,
            cm.type,
            cm.duration,
            cm.sort_order,

            ct.title AS topic_title,
            ct.sort_order AS topic_sort_order,

            COALESCE(
              smp.completed,
              0
            ) AS completed,

            smp.completed_at,

            COALESCE(
              smp.last_position_seconds,
              0
            ) AS last_position_seconds

          FROM course_materials cm

          INNER JOIN course_topics ct
            ON ct.id = cm.topic_id

          LEFT JOIN student_material_progress smp
            ON smp.material_id = cm.id
            AND smp.student_id = ?

          WHERE ct.course_id = ?
            AND ct.status = 'active'
            AND cm.status = 'active'

          ORDER BY
            ct.sort_order ASC,
            ct.id ASC,
            cm.sort_order ASC,
            cm.id ASC
        `,
        [
          studentId,
          courseId,
        ]
      )

    const materials =
      materialRows as Array<{
        material_id: number
        topic_id: number
        title: string
        type: "video" | "pdf"
        duration: string | null
        sort_order: number
        topic_title: string
        topic_sort_order: number
        completed: number
        completed_at: Date | null
        last_position_seconds: number
      }>

    const totalMaterials =
      materials.length

    const completedMaterials =
      materials.filter(
        (material) =>
          Boolean(material.completed)
      ).length

    const remainingMaterials =
      totalMaterials -
      completedMaterials

    const progressPercentage =
      totalMaterials > 0
        ? Number(
            (
              (
                completedMaterials /
                totalMaterials
              ) * 100
            ).toFixed(2)
          )
        : 0

    /*
     * Group materials by topic
     */
    const topicMap =
      new Map<
        number,
        {
          topicId: number
          topicTitle: string
          totalMaterials: number
          completedMaterials: number
          progressPercentage: number
          materials: Array<{
            id: number
            title: string
            type: "video" | "pdf"
            duration: string | null
            sortOrder: number
            completed: boolean
            completedAt: Date | null
            lastPositionSeconds: number
          }>
        }
      >()

    for (
      const material of materials
    ) {

      if (
        !topicMap.has(
          material.topic_id
        )
      ) {
        topicMap.set(
          material.topic_id,
          {
            topicId:
              material.topic_id,

            topicTitle:
              material.topic_title,

            totalMaterials: 0,

            completedMaterials: 0,

            progressPercentage: 0,

            materials: [],
          }
        )
      }

      const topic =
        topicMap.get(
          material.topic_id
        )!

      topic.totalMaterials++

      if (
        Boolean(
          material.completed
        )
      ) {
        topic.completedMaterials++
      }

      topic.materials.push({
        id:
          material.material_id,

        title:
          material.title,

        type:
          material.type,

        duration:
          material.duration,

        sortOrder:
          material.sort_order,

        completed:
          Boolean(
            material.completed
          ),

        completedAt:
          material.completed_at,

        lastPositionSeconds:
          material.last_position_seconds,
      })
    }

    const topics =
      Array.from(
        topicMap.values()
      ).map((topic) => ({
        ...topic,

        progressPercentage:
          topic.totalMaterials > 0
            ? Number(
                (
                  (
                    topic.completedMaterials /
                    topic.totalMaterials
                  ) * 100
                ).toFixed(2)
              )
            : 0,
      }))

    return res.status(200).json({
      success: true,

      data: {
        courseId,

        totalMaterials,

        completedMaterials,

        remainingMaterials,

        progressPercentage,

        topics,
      },
    })

  } catch (error) {

    console.error(
      "Error fetching course progress:",
      error
    )

    return res.status(500).json({
      success: false,
      message:
        "Unable to fetch course progress.",
    })
  }
}