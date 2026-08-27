import pool from "../config/database.js"

export async function getPublishedCourses() {
  const [rows] = await pool.query(`
    SELECT
      c.id,
      c.title,
      c.slug,
      c.short_description,
      c.description,
      c.category,
      c.level,
      c.duration,
      c.thumbnail,
      c.status,
      c.exam_available,
      c.created_at,
      c.updated_at,

      COUNT(DISTINCT ct.id) AS topic_count,
      COUNT(DISTINCT cm.id) AS material_count

    FROM courses c

    LEFT JOIN course_topics ct
      ON ct.course_id = c.id
      AND ct.status = 'active'

    LEFT JOIN course_materials cm
      ON cm.topic_id = ct.id
      AND cm.status = 'active'

    WHERE c.status = 'published'

    GROUP BY c.id

    ORDER BY c.created_at DESC
  `)

  return rows
}


export async function getCourseBySlug(
  slug: string
) {
  const [courseRows] = await pool.query(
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
        exam_available,
        created_at,
        updated_at
      FROM courses
      WHERE slug = ?
        AND status = 'published'
      LIMIT 1
    `,
    [slug]
  )

  const courses =
    courseRows as Array<{
      id: number
      title: string
      slug: string
      short_description: string | null
      description: string | null
      category: string | null
      level: string
      duration: string | null
      thumbnail: string | null
      status: string
      exam_available: number
      created_at: Date
      updated_at: Date
    }>

  if (courses.length === 0) {
    return null
  }

  const course = courses[0]

  const [topicRows] = await pool.query(
    `
      SELECT
        id,
        course_id,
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
    [course.id]
  )

  const topics =
    topicRows as Array<{
      id: number
      course_id: number
      title: string
      description: string | null
      duration: string | null
      sort_order: number
      status: string
    }>

  const topicIds =
    topics.map(
      (topic) => topic.id
    )

  let materials: Array<{
    id: number
    topic_id: number
    title: string
    type: "video" | "pdf"
    url: string | null
    duration: string | null
    sort_order: number
    status: string
  }> = []

  if (topicIds.length > 0) {

    const placeholders =
      topicIds.map(() => "?").join(",")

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
      materialRows as typeof materials
  }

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
            duration: material.duration,
            url: material.url,
          })),
    }))

  return {
    id: course.id,
    title: course.title,
    slug: course.slug,
    shortDescription:
      course.short_description,
    description: course.description,
    category: course.category,
    level: course.level,
    duration: course.duration,
    thumbnail: course.thumbnail,
    examAvailable:
      Boolean(course.exam_available),

    topics: formattedTopics,
  }
}