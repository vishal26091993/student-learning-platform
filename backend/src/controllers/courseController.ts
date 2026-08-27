import {
  Request,
  Response,
} from "express"

import {
  getCourseBySlug,
  getPublishedCourses,
} from "../services/courseService.js"


export async function listCourses(
  _req: Request,
  res: Response
) {
  try {

    const courses =
      await getPublishedCourses()

    return res.json({
      success: true,
      data: courses,
    })

  } catch (error) {

    console.error(
      "Error fetching courses:",
      error
    )

    return res.status(500).json({
      success: false,
      message:
        "Unable to fetch courses.",
    })
  }
}

export async function getCourse(
  req: Request,
  res: Response
) {
  try {
    const { slug } = req.params

    if (!slug || Array.isArray(slug)) {
      return res.status(400).json({
        success: false,
        message: "Course slug is required.",
      })
    }

    const course =
      await getCourseBySlug(slug)

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found.",
      })
    }

    return res.json({
      success: true,
      data: course,
    })

  } catch (error) {
    console.error(
      "Error fetching course:",
      error
    )

    return res.status(500).json({
      success: false,
      message: "Unable to fetch course.",
    })
  }
}