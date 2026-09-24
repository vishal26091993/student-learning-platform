import { Response } from "express"
import {
  ResultSetHeader,
  RowDataPacket,
} from "mysql2/promise"

import pool from "../config/database.js"
import { AuthRequest } from "../middleware/authMiddleware.js"


/*
 * =========================================================
 * TYPES
 * =========================================================
 */

interface ExamRow extends RowDataPacket {
  id: number
  course_id: number
  title: string
  description: string | null
  duration_minutes: number
  total_marks: number
  pass_percentage: number
  max_attempts: number
  status: "draft" | "published" | "archived"
  created_by: number | null
  created_at: Date
  updated_at: Date
}

interface QuestionRow extends RowDataPacket {
  id: number
  exam_id: number
  question: string
  question_type:
    | "single_choice"
    | "multiple_choice"
    | "true_false"
  marks: number
  negative_marks: number
  sort_order: number
  status: "active" | "inactive"
}

interface OptionRow extends RowDataPacket {
  id: number
  question_id: number
  option_text: string
  is_correct: number
  sort_order: number
}

interface StudentRow extends RowDataPacket {
  id: number
}

interface AttemptRow extends RowDataPacket {
  id: number
  exam_id: number
  student_id: number
  attempt_number: number
  started_at: Date
  submitted_at: Date | null
  total_questions: number
  attempted_questions: number
  correct_answers: number
  wrong_answers: number
  total_marks: number
  obtained_marks: number
  percentage: number
  result: "pending" | "passed" | "failed"
  status:
    | "in_progress"
    | "submitted"
    | "expired"
    | "cancelled"
}


/*
 * =========================================================
 * HELPERS
 * =========================================================
 */

function getPositiveInteger(value: unknown): number | null {
  const numberValue = Number(value)

  if (
    !Number.isInteger(numberValue) ||
    numberValue <= 0
  ) {
    return null
  }

  return numberValue
}


async function getStudentId(
  req: AuthRequest
): Promise<number | null> {

  if (!req.user) {
    return null
  }

  const [rows] =
    await pool.query<StudentRow[]>(
      `
        SELECT id
        FROM students
        WHERE user_id = ?
        LIMIT 1
      `,
      [req.user.userId]
    )

  if (rows.length === 0) {
    return null
  }

  return rows[0].id
}


function isAdmin(req: AuthRequest): boolean {
  return Boolean(
    req.user &&
    req.user.role === "admin"
  )
}


function isStudent(req: AuthRequest): boolean {
  return Boolean(
    req.user &&
    req.user.role === "student"
  )
}


/*
 * =========================================================
 * ADMIN
 * CREATE EXAM
 * =========================================================
 *
 * POST /api/exams
 */

export async function createExam(
  req: AuthRequest,
  res: Response
) {

  try {

    const body = req.body ?? {}

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      })
    }

    if (!isAdmin(req)) {
      return res.status(403).json({
        success: false,
        message: "Only administrators can create exams.",
      })
    }

    const courseId =
      getPositiveInteger(body.courseId)

    const title =
      typeof body.title === "string"
        ? body.title.trim()
        : ""

    const description =
      typeof body.description === "string"
        ? body.description.trim()
        : null

    const durationMinutes =
      Number(body.durationMinutes ?? 30)

    const passPercentage =
      Number(body.passPercentage ?? 40)

    const maxAttempts =
      Number(body.maxAttempts ?? 1)

    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: "Valid courseId is required.",
      })
    }

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Exam title is required.",
      })
    }

    if (
      !Number.isInteger(durationMinutes) ||
      durationMinutes <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Duration must be a positive integer.",
      })
    }

    if (
      !Number.isFinite(passPercentage) ||
      passPercentage < 0 ||
      passPercentage > 100
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Pass percentage must be between 0 and 100.",
      })
    }

    if (
      !Number.isInteger(maxAttempts) ||
      maxAttempts <= 0
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Maximum attempts must be a positive integer.",
      })
    }


    /*
     * Check course
     */

    const [courseRows] =
      await pool.query<RowDataPacket[]>(
        `
          SELECT
            id,
            title,
            status,
            exam_available
          FROM courses
          WHERE id = ?
          LIMIT 1
        `,
        [courseId]
      )

    if (courseRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Course not found.",
      })
    }

    const course =
      courseRows[0] as {
        id: number
        title: string
        status: string
        exam_available: number
      }


    if (course.status !== "published") {
      return res.status(400).json({
        success: false,
        message:
          "Exam cannot be created for an unpublished course.",
      })
    }


    if (!course.exam_available) {
      return res.status(400).json({
        success: false,
        message:
          "Examination is disabled for this course.",
      })
    }


    /*
     * Check existing exam
     */

    const [existingRows] =
      await pool.query<RowDataPacket[]>(
        `
          SELECT id
          FROM exams
          WHERE course_id = ?
            AND status != 'archived'
          LIMIT 1
        `,
        [courseId]
      )

    if (existingRows.length > 0) {
      return res.status(409).json({
        success: false,
        message:
          "An active exam already exists for this course.",
        data: {
          examId: existingRows[0].id,
        },
      })
    }


    /*
     * Create exam
     */

    const [result] =
      await pool.query<ResultSetHeader>(
        `
          INSERT INTO exams
          (
            course_id,
            title,
            description,
            duration_minutes,
            total_marks,
            pass_percentage,
            max_attempts,
            status,
            created_by
          )
          VALUES (?, ?, ?, ?, 0, ?, ?, 'draft', ?)
        `,
        [
          courseId,
          title,
          description,
          durationMinutes,
          passPercentage,
          maxAttempts,
          req.user.userId,
        ]
      )


    return res.status(201).json({
      success: true,
      message: "Exam created successfully.",
      data: {
        examId: result.insertId,
        courseId,
        title,
        description,
        durationMinutes,
        totalMarks: 0,
        passPercentage,
        maxAttempts,
        status: "draft",
      },
    })

  } catch (error) {

    console.error(
      "Error creating exam:",
      error
    )

    return res.status(500).json({
      success: false,
      message: "Unable to create exam.",
    })
  }
}


/*
 * =========================================================
 * ADMIN
 * ADD QUESTION
 * =========================================================
 *
 * POST /api/exams/:examId/questions
 */

export async function addQuestion(
  req: AuthRequest,
  res: Response
) {

  try {

    /*
     * IMPORTANT:
     * req.body may be undefined if the request
     * does not contain a parsed JSON body.
     */

    const body = req.body ?? {}

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      })
    }

    if (!isAdmin(req)) {
      return res.status(403).json({
        success: false,
        message:
          "Only administrators can add questions.",
      })
    }

    const examId =
      getPositiveInteger(req.params.examId)

    const question =
      typeof body.question === "string"
        ? body.question.trim()
        : ""

    const questionType =
      body.questionType || "single_choice"

    const marks =
      Number(body.marks ?? 1)

    const negativeMarks =
      Number(body.negativeMarks ?? 0)

    const sortOrder =
      Number(body.sortOrder ?? 0)


    if (!examId) {
      return res.status(400).json({
        success: false,
        message: "Invalid exam ID.",
      })
    }

    if (!question) {
      return res.status(400).json({
        success: false,
        message: "Question is required.",
      })
    }

    if (
      ![
        "single_choice",
        "multiple_choice",
        "true_false",
      ].includes(questionType)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid question type.",
      })
    }

    if (
      !Number.isFinite(marks) ||
      marks <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Marks must be greater than 0.",
      })
    }

    if (
      !Number.isFinite(negativeMarks) ||
      negativeMarks < 0
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Negative marks cannot be negative.",
      })
    }


    /*
     * Check exam
     */

    const [examRows] =
      await pool.query<ExamRow[]>(
        `
          SELECT *
          FROM exams
          WHERE id = ?
          LIMIT 1
        `,
        [examId]
      )

    if (examRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Exam not found.",
      })
    }

    if (examRows[0].status === "archived") {
      return res.status(400).json({
        success: false,
        message:
          "Cannot add questions to an archived exam.",
      })
    }


    /*
     * Insert question
     */

    const [result] =
      await pool.query<ResultSetHeader>(
        `
          INSERT INTO exam_questions
          (
            exam_id,
            question,
            question_type,
            marks,
            negative_marks,
            sort_order,
            status
          )
          VALUES (?, ?, ?, ?, ?, ?, 'active')
        `,
        [
          examId,
          question,
          questionType,
          marks,
          negativeMarks,
          sortOrder,
        ]
      )


    /*
     * Recalculate total marks
     */

    await pool.query(
      `
        UPDATE exams
        SET total_marks = (
          SELECT COALESCE(
            SUM(marks),
            0
          )
          FROM exam_questions
          WHERE exam_id = ?
            AND status = 'active'
        )
        WHERE id = ?
      `,
      [
        examId,
        examId,
      ]
    )


    return res.status(201).json({
      success: true,
      message: "Question added successfully.",
      data: {
        questionId: result.insertId,
        examId,
        question,
        questionType,
        marks,
        negativeMarks,
        sortOrder,
      },
    })

  } catch (error) {

    console.error(
      "Error adding exam question:",
      error
    )

    return res.status(500).json({
      success: false,
      message:
        "Unable to add exam question.",
    })
  }
}


/*
 * =========================================================
 * ADMIN
 * ADD OPTION
 * =========================================================
 *
 * POST /api/exams/questions/:questionId/options
 */

export async function addOption(
  req: AuthRequest,
  res: Response
) {

  try {

    const body = req.body ?? {}

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      })
    }

    if (!isAdmin(req)) {
      return res.status(403).json({
        success: false,
        message:
          "Only administrators can add options.",
      })
    }

    const questionId =
      getPositiveInteger(
        req.params.questionId
      )

    const optionText =
      typeof body.optionText === "string"
        ? body.optionText.trim()
        : ""

    const isCorrect =
      body.isCorrect === true ||
      body.isCorrect === 1

    const sortOrder =
      Number(body.sortOrder ?? 0)


    if (!questionId) {
      return res.status(400).json({
        success: false,
        message: "Invalid question ID.",
      })
    }

    if (!optionText) {
      return res.status(400).json({
        success: false,
        message: "Option text is required.",
      })
    }


    /*
     * Get question
     */

    const [questionRows] =
      await pool.query<QuestionRow[]>(
        `
          SELECT *
          FROM exam_questions
          WHERE id = ?
          LIMIT 1
        `,
        [questionId]
      )

    if (questionRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Question not found.",
      })
    }


    /*
     * For single-choice and true/false,
     * only one correct option is allowed.
     */

    if (
      isCorrect &&
      questionRows[0].question_type !==
        "multiple_choice"
    ) {

      await pool.query(
        `
          UPDATE exam_options
          SET is_correct = 0
          WHERE question_id = ?
        `,
        [questionId]
      )
    }


    const [result] =
      await pool.query<ResultSetHeader>(
        `
          INSERT INTO exam_options
          (
            question_id,
            option_text,
            is_correct,
            sort_order
          )
          VALUES (?, ?, ?, ?)
        `,
        [
          questionId,
          optionText,
          isCorrect ? 1 : 0,
          sortOrder,
        ]
      )


    return res.status(201).json({
      success: true,
      message: "Option added successfully.",
      data: {
        optionId: result.insertId,
        questionId,
        optionText,
        isCorrect,
        sortOrder,
      },
    })

  } catch (error) {

    console.error(
      "Error adding exam option:",
      error
    )

    return res.status(500).json({
      success: false,
      message:
        "Unable to add exam option.",
    })
  }
}


/*
 * =========================================================
 * ADMIN
 * PUBLISH EXAM
 * =========================================================
 *
 * PATCH /api/exams/:examId/publish
 */

export async function publishExam(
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

    if (!isAdmin(req)) {
      return res.status(403).json({
        success: false,
        message:
          "Only administrators can publish exams.",
      })
    }

    const examId =
      getPositiveInteger(req.params.examId)

    if (!examId) {
      return res.status(400).json({
        success: false,
        message: "Invalid exam ID.",
      })
    }


    /*
     * Check exam
     */

    const [examRows] =
      await pool.query<ExamRow[]>(
        `
          SELECT *
          FROM exams
          WHERE id = ?
          LIMIT 1
        `,
        [examId]
      )

    if (examRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Exam not found.",
      })
    }


    /*
     * Check questions
     */

    const [questionRows] =
      await pool.query<RowDataPacket[]>(
        `
          SELECT
            COUNT(*) AS total_questions
          FROM exam_questions
          WHERE exam_id = ?
            AND status = 'active'
        `,
        [examId]
      )

    const totalQuestions =
      Number(questionRows[0].total_questions)


    if (totalQuestions === 0) {
      return res.status(400).json({
        success: false,
        message:
          "Add at least one active question before publishing.",
      })
    }


    /*
     * Check options
     */

    const [invalidQuestionRows] =
      await pool.query<RowDataPacket[]>(
        `
          SELECT
            eq.id
          FROM exam_questions eq
          LEFT JOIN exam_options eo
            ON eo.question_id = eq.id
          WHERE eq.exam_id = ?
            AND eq.status = 'active'
          GROUP BY eq.id
          HAVING COUNT(eo.id) < 2
        `,
        [examId]
      )


    if (invalidQuestionRows.length > 0) {
      return res.status(400).json({
        success: false,
        message:
          "Every active question must have at least two options.",
        data: {
          invalidQuestionIds:
            invalidQuestionRows.map(
              (row) => row.id
            ),
        },
      })
    }


    /*
     * Recalculate total marks before publishing
     */

    await pool.query(
      `
        UPDATE exams
        SET total_marks = (
          SELECT COALESCE(
            SUM(marks),
            0
          )
          FROM exam_questions
          WHERE exam_id = ?
            AND status = 'active'
        )
        WHERE id = ?
      `,
      [
        examId,
        examId,
      ]
    )


    await pool.query(
      `
        UPDATE exams
        SET status = 'published'
        WHERE id = ?
      `,
      [examId]
    )


    return res.json({
      success: true,
      message: "Exam published successfully.",
      data: {
        examId,
        status: "published",
      },
    })

  } catch (error) {

    console.error(
      "Error publishing exam:",
      error
    )

    return res.status(500).json({
      success: false,
      message:
        "Unable to publish exam.",
    })
  }
}


/*
 * =========================================================
 * GET EXAM
 * ADMIN / STUDENT
 * =========================================================
 *
 * GET /api/exams/:examId
 *
 * Admin gets correct answers.
 * Student does NOT get correct answers.
 */

export async function getExam(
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

    const examId =
      getPositiveInteger(req.params.examId)

    if (!examId) {
      return res.status(400).json({
        success: false,
        message: "Invalid exam ID.",
      })
    }


    const [examRows] =
      await pool.query<ExamRow[]>(
        `
          SELECT *
          FROM exams
          WHERE id = ?
          LIMIT 1
        `,
        [examId]
      )

    if (examRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Exam not found.",
      })
    }

    const exam =
      examRows[0]


    /*
     * Student cannot access draft/archived exam.
     */

    if (
      isStudent(req) &&
      exam.status !== "published"
    ) {
      return res.status(404).json({
        success: false,
        message: "Exam is not available.",
      })
    }


    const [questionRows] =
      await pool.query<QuestionRow[]>(
        `
          SELECT
            id,
            exam_id,
            question,
            question_type,
            marks,
            negative_marks,
            sort_order,
            status
          FROM exam_questions
          WHERE exam_id = ?
            AND status = 'active'
          ORDER BY sort_order ASC, id ASC
        `,
        [examId]
      )


    const questionIds =
      questionRows.map(
        (question) => question.id
      )


    let optionRows:
      OptionRow[] = []


    if (questionIds.length > 0) {

      const placeholders =
        questionIds.map(() => "?").join(",")

      const [rows] =
        await pool.query<OptionRow[]>(
          `
            SELECT
              id,
              question_id,
              option_text,
              is_correct,
              sort_order
            FROM exam_options
            WHERE question_id IN (${placeholders})
            ORDER BY sort_order ASC, id ASC
          `,
          questionIds
        )

      optionRows = rows
    }


    const questions =
      questionRows.map(
        (question) => {

          const options =
            optionRows
              .filter(
                (option) =>
                  option.question_id ===
                  question.id
              )
              .map(
                (option) => ({
                  id: option.id,
                  text: option.option_text,

                  ...(isAdmin(req)
                    ? {
                        isCorrect:
                          Boolean(
                            option.is_correct
                          ),
                      }
                    : {}),
                })
              )

          return {
            id: question.id,
            question:
              question.question,
            questionType:
              question.question_type,
            marks:
              question.marks,
            negativeMarks:
              question.negative_marks,
            sortOrder:
              question.sort_order,
            options,
          }
        }
      )


    return res.json({
      success: true,
      data: {
        id: exam.id,
        courseId: exam.course_id,
        title: exam.title,
        description: exam.description,
        durationMinutes:
          exam.duration_minutes,
        totalMarks:
          exam.total_marks,
        passPercentage:
          exam.pass_percentage,
        maxAttempts:
          exam.max_attempts,
        status:
          exam.status,
        totalQuestions:
          questions.length,
        questions,
      },
    })

  } catch (error) {

    console.error(
      "Error fetching exam:",
      error
    )

    return res.status(500).json({
      success: false,
      message: "Unable to fetch exam.",
    })
  }
}


/*
 * =========================================================
 * STUDENT
 * START EXAM
 * =========================================================
 *
 * POST /api/student/exams/:examId/start
 */

export async function startExam(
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

    if (!isStudent(req)) {
      return res.status(403).json({
        success: false,
        message:
          "Only students can start an exam.",
      })
    }

    const examId =
      getPositiveInteger(req.params.examId)

    if (!examId) {
      return res.status(400).json({
        success: false,
        message: "Invalid exam ID.",
      })
    }


    const studentId =
      await getStudentId(req)

    if (!studentId) {
      return res.status(404).json({
        success: false,
        message:
          "Student profile not found.",
      })
    }


    /*
     * Get exam
     */

    const [examRows] =
      await pool.query<ExamRow[]>(
        `
          SELECT *
          FROM exams
          WHERE id = ?
          LIMIT 1
        `,
        [examId]
      )

    if (examRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Exam not found.",
      })
    }

    const exam =
      examRows[0]


    if (exam.status !== "published") {
      return res.status(400).json({
        success: false,
        message:
          "This exam is not available.",
      })
    }


    /*
     * Check course enrollment
     */

    const [enrollmentRows] =
      await pool.query<RowDataPacket[]>(
        `
          SELECT
            sc.id,
            sc.status
          FROM student_courses sc
          WHERE sc.student_id = ?
            AND sc.course_id = ?
            AND sc.status IN (
              'active',
              'completed'
            )
          LIMIT 1
        `,
        [
          studentId,
          exam.course_id,
        ]
      )

    if (enrollmentRows.length === 0) {
      return res.status(403).json({
        success: false,
        message:
          "You are not enrolled in this course.",
      })
    }


    /*
     * Check course completion
     */

    const [materialCountRows] =
      await pool.query<RowDataPacket[]>(
        `
          SELECT
            COUNT(cm.id) AS total_materials,

            COUNT(
              CASE
                WHEN smp.completed = 1
                THEN 1
              END
            ) AS completed_materials

          FROM course_topics ct

          INNER JOIN course_materials cm
            ON cm.topic_id = ct.id
            AND cm.status = 'active'

          LEFT JOIN student_material_progress smp
            ON smp.material_id = cm.id
            AND smp.student_id = ?

          WHERE ct.course_id = ?
            AND ct.status = 'active'
        `,
        [
          studentId,
          exam.course_id,
        ]
      )


    const totalMaterials =
      Number(
        materialCountRows[0].total_materials
      )

    const completedMaterials =
      Number(
        materialCountRows[0].completed_materials
      )


    if (
      totalMaterials > 0 &&
      completedMaterials < totalMaterials
    ) {
      return res.status(403).json({
        success: false,
        message:
          "Complete all course materials before starting the examination.",
        data: {
          totalMaterials,
          completedMaterials,
          remainingMaterials:
            totalMaterials -
            completedMaterials,
        },
      })
    }


    /*
     * Check existing in-progress attempt
     */

    const [activeAttemptRows] =
      await pool.query<AttemptRow[]>(
        `
          SELECT *
          FROM exam_attempts
          WHERE exam_id = ?
            AND student_id = ?
            AND status = 'in_progress'
          ORDER BY id DESC
          LIMIT 1
        `,
        [
          examId,
          studentId,
        ]
      )


    if (activeAttemptRows.length > 0) {

      const attempt =
        activeAttemptRows[0]

      return res.json({
        success: true,
        message:
          "Existing exam attempt resumed.",
        data: {
          attemptId:
            attempt.id,
          examId:
            exam.id,
          attemptNumber:
            attempt.attempt_number,
          startedAt:
            attempt.started_at,
          durationMinutes:
            exam.duration_minutes,
        },
      })
    }


    /*
     * Count previous attempts
     */

    const [attemptCountRows] =
      await pool.query<RowDataPacket[]>(
        `
          SELECT COUNT(*) AS total_attempts
          FROM exam_attempts
          WHERE exam_id = ?
            AND student_id = ?
            AND status IN (
              'submitted',
              'expired'
            )
        `,
        [
          examId,
          studentId,
        ]
      )


    const previousAttempts =
      Number(
        attemptCountRows[0].total_attempts
      )


    if (
      previousAttempts >=
      exam.max_attempts
    ) {
      return res.status(403).json({
        success: false,
        message:
          "Maximum exam attempts reached.",
        data: {
          maxAttempts:
            exam.max_attempts,
          attemptsUsed:
            previousAttempts,
        },
      })
    }


    /*
     * Count questions
     */

    const [questionCountRows] =
      await pool.query<RowDataPacket[]>(
        `
          SELECT
            COUNT(*) AS total_questions
          FROM exam_questions
          WHERE exam_id = ?
            AND status = 'active'
        `,
        [examId]
      )


    const totalQuestions =
      Number(
        questionCountRows[0].total_questions
      )


    if (totalQuestions === 0) {
      return res.status(400).json({
        success: false,
        message:
          "This exam has no active questions.",
      })
    }


    /*
     * Create attempt
     */

    const attemptNumber =
      previousAttempts + 1


    const [result] =
      await pool.query<ResultSetHeader>(
        `
          INSERT INTO exam_attempts
          (
            exam_id,
            student_id,
            attempt_number,
            total_questions,
            total_marks,
            result,
            status
          )
          VALUES (?, ?, ?, ?, ?, 'pending', 'in_progress')
        `,
        [
          examId,
          studentId,
          attemptNumber,
          totalQuestions,
          exam.total_marks,
        ]
      )


    return res.status(201).json({
      success: true,
      message: "Exam started successfully.",
      data: {
        attemptId:
          result.insertId,
        examId:
          exam.id,
        attemptNumber,
        startedAt:
          new Date(),
        durationMinutes:
          exam.duration_minutes,
        totalQuestions,
        totalMarks:
          exam.total_marks,
      },
    })

  } catch (error) {

    console.error(
      "Error starting exam:",
      error
    )

    return res.status(500).json({
      success: false,
      message:
        "Unable to start exam.",
    })
  }
}


/*
 * =========================================================
 * STUDENT
 * SUBMIT EXAM
 * =========================================================
 *
 * POST /api/student/exams/attempts/:attemptId/submit
 *
 * Body:
 *
 * {
 *   "answers": [
 *     {
 *       "questionId": 1,
 *       "selectedOptionId": 5
 *     },
 *     {
 *       "questionId": 2,
 *       "selectedOptionIds": [7, 8]
 *     }
 *   ]
 * }
 */

export async function submitExam(
  req: AuthRequest,
  res: Response
) {

  const connection =
    await pool.getConnection()

  try {

    const body = req.body ?? {}

    if (!req.user) {
      connection.release()

      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      })
    }

    if (!isStudent(req)) {
      connection.release()

      return res.status(403).json({
        success: false,
        message:
          "Only students can submit exams.",
      })
    }

    const attemptId =
      getPositiveInteger(
        req.params.attemptId
      )

    if (!attemptId) {
      connection.release()

      return res.status(400).json({
        success: false,
        message:
          "Invalid attempt ID.",
      })
    }


    const answers =
      Array.isArray(body.answers)
        ? body.answers
        : []


    const studentId =
      await (async () => {

        const [rows] =
          await connection.query<StudentRow[]>(
            `
              SELECT id
              FROM students
              WHERE user_id = ?
              LIMIT 1
            `,
            [req.user!.userId]
          )

        return rows.length > 0
          ? rows[0].id
          : null
      })()


    if (!studentId) {
      connection.release()

      return res.status(404).json({
        success: false,
        message:
          "Student profile not found.",
      })
    }


    /*
     * Lock attempt
     */

    const [attemptRows] =
      await connection.query<AttemptRow[]>(
        `
          SELECT *
          FROM exam_attempts
          WHERE id = ?
            AND student_id = ?
          FOR UPDATE
        `,
        [
          attemptId,
          studentId,
        ]
      )


    if (attemptRows.length === 0) {
      connection.release()

      return res.status(404).json({
        success: false,
        message:
          "Exam attempt not found.",
      })
    }


    const attempt =
      attemptRows[0]


    if (
      attempt.status !==
      "in_progress"
    ) {
      connection.release()

      return res.status(409).json({
        success: false,
        message:
          "This exam attempt has already been submitted.",
      })
    }


    /*
     * Get exam
     */

    const [examRows] =
      await connection.query<ExamRow[]>(
        `
          SELECT *
          FROM exams
          WHERE id = ?
          LIMIT 1
        `,
        [attempt.exam_id]
      )


    if (examRows.length === 0) {
      connection.release()

      return res.status(404).json({
        success: false,
        message: "Exam not found.",
      })
    }


    const exam =
      examRows[0]


    /*
     * Check timeout
     */

    const startedAt =
      new Date(
        attempt.started_at
      ).getTime()

    const now =
      Date.now()

    const durationMilliseconds =
      exam.duration_minutes *
      60 *
      1000

    const expired =
      now >
      startedAt +
      durationMilliseconds


    /*
     * Get all active questions
     */

    const [questionRows] =
      await connection.query<QuestionRow[]>(
        `
          SELECT *
          FROM exam_questions
          WHERE exam_id = ?
            AND status = 'active'
          ORDER BY sort_order ASC, id ASC
        `,
        [exam.id]
      )


    /*
     * Get all options
     */

    const questionIds =
      questionRows.map(
        (question) => question.id
      )


    let optionRows:
      OptionRow[] = []


    if (questionIds.length > 0) {

      const placeholders =
        questionIds.map(() => "?").join(",")

      const [rows] =
        await connection.query<OptionRow[]>(
          `
            SELECT
              id,
              question_id,
              option_text,
              is_correct,
              sort_order
            FROM exam_options
            WHERE question_id IN (${placeholders})
          `,
          questionIds
        )

      optionRows = rows
    }


    /*
     * Normalize submitted answers
     */

    const answerMap =
      new Map<
        number,
        {
          selectedOptionId?: number
          selectedOptionIds?: number[]
        }
      >()


    for (const answer of answers) {

      const questionId =
        getPositiveInteger(
          answer?.questionId
        )

      if (!questionId) {
        continue
      }


      const selectedOptionId =
        getPositiveInteger(
          answer?.selectedOptionId
        )


      const selectedOptionIds =
        Array.isArray(
          answer?.selectedOptionIds
        )
          ? answer.selectedOptionIds
              .map(
                (id: unknown) =>
                  getPositiveInteger(id)
              )
              .filter(
                (
                  id: number | null
                ): id is number =>
                  id !== null
              )
          : undefined


      answerMap.set(
        questionId,
        {
          ...(selectedOptionId
            ? {
                selectedOptionId,
              }
            : {}),

          ...(selectedOptionIds &&
          selectedOptionIds.length > 0
            ? {
                selectedOptionIds,
              }
            : {}),
        }
      )
    }


    /*
     * Calculate result
     */

    let attemptedQuestions = 0
    let correctAnswers = 0
    let wrongAnswers = 0
    let obtainedMarks = 0


    await connection.beginTransaction()


    for (const question of questionRows) {

      const submitted =
        answerMap.get(
          question.id
        )


      if (!submitted) {
        continue
      }


      let isAttempted =
        false

      let isCorrect =
        false

      let selectedOptionId:
        number | null = null

      let answerText:
        string | null = null


      /*
       * SINGLE CHOICE
       */

      if (
        question.question_type ===
        "single_choice"
      ) {

        if (
          submitted.selectedOptionId
        ) {

          isAttempted = true

          selectedOptionId =
            submitted.selectedOptionId


          const correctOptions =
            optionRows
              .filter(
                (option) =>
                  option.question_id ===
                  question.id &&
                  Boolean(
                    option.is_correct
                  )
              )
              .map(
                (option) =>
                  option.id
              )


          isCorrect =
            correctOptions.length === 1 &&
            correctOptions[0] ===
              submitted.selectedOptionId
        }
      }


      /*
       * TRUE / FALSE
       */

      else if (
        question.question_type ===
        "true_false"
      ) {

        if (
          submitted.selectedOptionId
        ) {

          isAttempted = true

          selectedOptionId =
            submitted.selectedOptionId


          const correctOptions =
            optionRows
              .filter(
                (option) =>
                  option.question_id ===
                  question.id &&
                  Boolean(
                    option.is_correct
                  )
              )
              .map(
                (option) =>
                  option.id
              )


          isCorrect =
            correctOptions.length === 1 &&
            correctOptions[0] ===
              submitted.selectedOptionId
        }
      }


      /*
       * MULTIPLE CHOICE
       */

      else if (
        question.question_type ===
        "multiple_choice"
      ) {

        const selectedIds =
          submitted.selectedOptionIds ||
          []


        if (selectedIds.length > 0) {

          isAttempted = true


          answerText =
            JSON.stringify(
              selectedIds
            )


          const correctIds =
            optionRows
              .filter(
                (option) =>
                  option.question_id ===
                  question.id &&
                  Boolean(
                    option.is_correct
                  )
              )
              .map(
                (option) =>
                  option.id
              )
              .sort(
                (a, b) => a - b
              )


          const submittedIds =
            [...selectedIds]
              .sort(
                (a, b) => a - b
              )


          isCorrect =
            correctIds.length ===
              submittedIds.length &&
            correctIds.every(
              (
                value,
                index
              ) =>
                value ===
                submittedIds[index]
            )
        }
      }


      if (isAttempted) {

        attemptedQuestions++


        let marksObtained =
          0


        if (isCorrect) {

          correctAnswers++

          marksObtained =
            Number(question.marks)

          obtainedMarks +=
            marksObtained

        } else {

          wrongAnswers++

          marksObtained =
            -Number(
              question.negative_marks
            )

          obtainedMarks +=
            marksObtained
        }


        await connection.query(
          `
            INSERT INTO exam_answers
            (
              attempt_id,
              question_id,
              selected_option_id,
              answer_text,
              is_correct,
              marks_obtained
            )
            VALUES (?, ?, ?, ?, ?, ?)
          `,
          [
            attempt.id,
            question.id,
            selectedOptionId,
            answerText,
            isCorrect ? 1 : 0,
            marksObtained,
          ]
        )
      }
    }


    /*
     * Prevent negative total marks
     */

    obtainedMarks =
      Math.max(
        0,
        obtainedMarks
      )


    const percentage =
      exam.total_marks > 0
        ? Number(
            (
              (
                obtainedMarks /
                Number(exam.total_marks)
              ) *
              100
            ).toFixed(2)
          )
        : 0


    const result =
      !expired &&
      percentage >=
        Number(exam.pass_percentage)
        ? "passed"
        : "failed"


    const finalStatus =
      expired
        ? "expired"
        : "submitted"


    /*
     * Update attempt
     */

    await connection.query(
      `
        UPDATE exam_attempts
        SET
          submitted_at =
            CURRENT_TIMESTAMP,
          attempted_questions = ?,
          correct_answers = ?,
          wrong_answers = ?,
          obtained_marks = ?,
          percentage = ?,
          result = ?,
          status = ?
        WHERE id = ?
      `,
      [
        attemptedQuestions,
        correctAnswers,
        wrongAnswers,
        obtainedMarks,
        percentage,
        result,
        finalStatus,
        attempt.id,
      ]
    )


    await connection.commit()

    connection.release()


    return res.json({
      success: true,
      message:
        expired
          ? "Exam time expired and the attempt was submitted."
          : "Exam submitted successfully.",
      data: {
        attemptId:
          attempt.id,
        examId:
          exam.id,
        attemptNumber:
          attempt.attempt_number,
        totalQuestions:
          questionRows.length,
        attemptedQuestions,
        correctAnswers,
        wrongAnswers,
        totalMarks:
          Number(exam.total_marks),
        obtainedMarks,
        percentage,
        passPercentage:
          Number(exam.pass_percentage),
        result,
        status:
          finalStatus,
        submittedAt:
          new Date(),
      },
    })

  } catch (error) {

    await connection.rollback()

    connection.release()

    console.error(
      "Error submitting exam:",
      error
    )

    return res.status(500).json({
      success: false,
      message:
        "Unable to submit exam.",
    })
  }
}


/*
 * =========================================================
 * STUDENT
 * ATTEMPT HISTORY
 * =========================================================
 *
 * GET /api/student/exams/:examId/attempts
 */

export async function getExamAttempts(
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

    if (!isStudent(req)) {
      return res.status(403).json({
        success: false,
        message:
          "Only students can view exam attempts.",
      })
    }

    const examId =
      getPositiveInteger(
        req.params.examId
      )

    if (!examId) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid exam ID.",
      })
    }


    const studentId =
      await getStudentId(req)

    if (!studentId) {
      return res.status(404).json({
        success: false,
        message:
          "Student profile not found.",
      })
    }


    const [rows] =
      await pool.query<AttemptRow[]>(
        `
          SELECT
            id,
            exam_id,
            student_id,
            attempt_number,
            started_at,
            submitted_at,
            total_questions,
            attempted_questions,
            correct_answers,
            wrong_answers,
            total_marks,
            obtained_marks,
            percentage,
            result,
            status
          FROM exam_attempts
          WHERE exam_id = ?
            AND student_id = ?
          ORDER BY attempt_number DESC
        `,
        [
          examId,
          studentId,
        ]
      )


    return res.json({
      success: true,
      data: rows.map(
        (attempt) => ({
          id:
            attempt.id,
          examId:
            attempt.exam_id,
          attemptNumber:
            attempt.attempt_number,
          startedAt:
            attempt.started_at,
          submittedAt:
            attempt.submitted_at,
          totalQuestions:
            attempt.total_questions,
          attemptedQuestions:
            attempt.attempted_questions,
          correctAnswers:
            attempt.correct_answers,
          wrongAnswers:
            attempt.wrong_answers,
          totalMarks:
            attempt.total_marks,
          obtainedMarks:
            attempt.obtained_marks,
          percentage:
            attempt.percentage,
          result:
            attempt.result,
          status:
            attempt.status,
        })
      ),
    })

  } catch (error) {

    console.error(
      "Error fetching exam attempts:",
      error
    )

    return res.status(500).json({
      success: false,
      message:
        "Unable to fetch exam attempts.",
    })
  }
}


/*
 * =========================================================
 * ADMIN
 * LIST EXAMS BY COURSE
 * =========================================================
 *
 * GET /api/exams/course/:courseId
 */

export async function getCourseExams(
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

    const courseId =
      getPositiveInteger(
        req.params.courseId
      )

    if (!courseId) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid course ID.",
      })
    }


    const [rows] =
      await pool.query<ExamRow[]>(
        `
          SELECT
            id,
            course_id,
            title,
            description,
            duration_minutes,
            total_marks,
            pass_percentage,
            max_attempts,
            status,
            created_by,
            created_at,
            updated_at
          FROM exams
          WHERE course_id = ?
            AND status != 'archived'
          ORDER BY id DESC
        `,
        [courseId]
      )


    return res.json({
      success: true,
      data: rows.map(
        (exam) => ({
          id:
            exam.id,
          courseId:
            exam.course_id,
          title:
            exam.title,
          description:
            exam.description,
          durationMinutes:
            exam.duration_minutes,
          totalMarks:
            exam.total_marks,
          passPercentage:
            exam.pass_percentage,
          maxAttempts:
            exam.max_attempts,
          status:
            exam.status,
          createdBy:
            exam.created_by,
          createdAt:
            exam.created_at,
          updatedAt:
            exam.updated_at,
        })
      ),
    })

  } catch (error) {

    console.error(
      "Error fetching course exams:",
      error
    )

    return res.status(500).json({
      success: false,
      message:
        "Unable to fetch course exams.",
    })
  }
}