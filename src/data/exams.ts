export interface ExamQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  marks: number
}

export interface Exam {
  id: string
  courseSlug: string
  title: string
  description: string

  totalQuestions: number
  durationMinutes: number

  passingPercentage: number

  attemptsAllowed: number

  instructions: string[]

  questions: ExamQuestion[]
}

export const exams: Exam[] = [
  {
    id: "exam-react-node",

    courseSlug: "react-node-fundamentals",

    title: "React & Node.js Fundamentals Examination",

    description:
      "Test your understanding of React, Node.js, Express and full-stack application development.",

    totalQuestions: 50,

    durationMinutes: 60,

    passingPercentage: 50,

    attemptsAllowed: 2,

    instructions: [
      "The examination contains 50 multiple-choice questions.",
      "You will have 60 minutes to complete the examination.",
      "Each question has one correct answer.",
      "You can move between questions using the question navigator.",
      "You can mark questions for review before submitting.",
      "Do not refresh or close the browser during the examination.",
      "Make sure your internet connection is stable.",
      "Once the examination is submitted, your answers cannot be changed.",
      "A passing score is required to receive the course certificate.",
    ],

   questions: [
  {
    id: "q1",
    question:
      "Which technology is primarily used to build user interfaces?",
    options: [
      "React",
      "MySQL",
      "Node.js",
      "MongoDB",
    ],
    correctAnswer: 0,
    marks: 1,
  },

  {
    id: "q2",
    question:
      "Which runtime environment allows JavaScript to run on the server?",
    options: [
      "React",
      "Node.js",
      "CSS",
      "HTML",
    ],
    correctAnswer: 1,
    marks: 1,
  },

  {
    id: "q3",
    question:
      "Which framework is commonly used to build APIs with Node.js?",
    options: [
      "Express",
      "Tailwind CSS",
      "React Router",
      "Vite",
    ],
    correctAnswer: 0,
    marks: 1,
  },

  {
    id: "q4",
    question:
      "Which React feature is used to store component state?",
    options: [
      "useState",
      "useRoute",
      "useServer",
      "useDatabase",
    ],
    correctAnswer: 0,
    marks: 1,
  },

  {
    id: "q5",
    question:
      "Which command is commonly used to start a Vite development server?",
    options: [
      "npm run dev",
      "npm run database",
      "npm run server-only",
      "npm start-vite-only",
    ],
    correctAnswer: 0,
    marks: 1,
  },

  {
    id: "q6",
    question:
      "Which HTTP method is normally used to create a new resource?",
    options: [
      "GET",
      "POST",
      "DELETE",
      "HEAD",
    ],
    correctAnswer: 1,
    marks: 1,
  },

  {
    id: "q7",
    question:
      "Which HTTP status code usually indicates a successful request?",
    options: [
      "200",
      "404",
      "500",
      "401",
    ],
    correctAnswer: 0,
    marks: 1,
  },

  {
    id: "q8",
    question:
      "Which technology is commonly used to store relational data?",
    options: [
      "MySQL",
      "React",
      "CSS",
      "Vite",
    ],
    correctAnswer: 0,
    marks: 1,
  },

  {
    id: "q9",
    question:
      "What does API commonly stand for?",
    options: [
      "Application Programming Interface",
      "Application Page Integration",
      "Advanced Programming Internet",
      "Application Process Information",
    ],
    correctAnswer: 0,
    marks: 1,
  },

  {
    id: "q10",
    question:
      "Which library is used in this project for client-side routing?",
    options: [
      "React Router",
      "Express",
      "MySQL",
      "Axios Server",
    ],
    correctAnswer: 0,
    marks: 1,
  },
],
  },
]