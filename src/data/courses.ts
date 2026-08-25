export interface CourseMaterial {
  id: string
  title: string
  type: "video" | "pdf"
  duration?: string
  url?: string
}

export interface CourseTopic {
  id: string
  title: string
  description: string
  duration: string
  completed: boolean
  materials: CourseMaterial[]
}

export interface Course {
  id: string
  slug: string
  title: string
  shortDescription: string
  description: string
  category: string
  level: "Beginner" | "Intermediate" | "Advanced"

  lessons: number
  duration: string

  students: number
  rating: number

  progress: number

  whatYouLearn: string[]

  topics: CourseTopic[]

  examAvailable: boolean
  examId?: string
}

export const courses: Course[] = [
  {
    id: "course-react-node",

    slug: "react-node-fundamentals",

    title: "React & Node.js Fundamentals",

    shortDescription:
      "Learn modern frontend and backend development using React and Node.js.",

    description:
      "Build modern full-stack applications by learning React, Node.js, Express and API architecture.",

    category: "Full Stack Development",

    level: "Beginner",

    lessons: 12,

    duration: "8 hours",

    students: 1248,

    rating: 4.8,

    progress: 68,

    whatYouLearn: [
      "Understand modern full-stack application architecture",

      "Build reusable React components",

      "Manage React state and application data",

      "Create responsive and modern user interfaces",

      "Build REST APIs using Node.js and Express",

      "Connect React applications with backend APIs",

      "Understand authentication and authorization",

      "Work with course, student and examination data",

      "Understand frontend and backend communication",

      "Build production-ready full-stack applications",
    ],

    examAvailable: true,
    examId: "exam-react-node",

    topics: [
      {
        id: "topic-1",

        title: "Introduction to Full Stack Development",

        description:
          "Understand frontend, backend and how modern web applications communicate.",

        duration: "45 min",

        completed: true,

        materials: [
          {
            id: "material-1",

            title: "What is Full Stack Development?",

            type: "video",

            duration: "12 min",

          },

          {
            id: "material-2",

            title: "Full Stack Development Notes",

            type: "pdf",

          },
        ],
      },

      {
        id: "topic-2",

        title: "React Fundamentals",

        description:
          "Learn components, props, state and modern React application structure.",

        duration: "1 hr 30 min",

        completed: true,

        materials: [
          {
            id: "material-3",

            title: "React Components",

            type: "video",

            duration: "18 min",

          },

          {
            id: "material-4",

            title: "React Fundamentals PDF",

            type: "pdf",

          },
        ],
      },

      {
        id: "topic-3",

        title: "React Routing",

        description:
          "Learn how to build multi-page experiences with React Router.",

        duration: "50 min",

        completed: false,

        materials: [
          {
            id: "material-5",

            title: "React Router Introduction",

            type: "video",

            duration: "20 min",

          },

          {
            id: "material-6",

            title: "Routing Guide",

            type: "pdf",

          },
        ],
      },

      {
        id: "topic-4",

        title: "Node.js Fundamentals",

        description:
          "Understand Node.js runtime, modules and backend application structure.",

        duration: "1 hr 15 min",

        completed: false,

        materials: [
          {
            id: "material-7",

            title: "Node.js Introduction",

            type: "video",

            duration: "22 min",

          },

          {
            id: "material-8",

            title: "Node.js Fundamentals",

            type: "pdf",

          },
        ],
      },
    ],
  },
]