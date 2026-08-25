export interface Student {
  id: string
  firstName: string
  lastName: string
  email: string
  mobile: string
  profileImage?: string
  emailVerified: boolean
  mobileVerified: boolean
}

export const currentStudent: Student = {
  id: "student-001",

  firstName: "Student",

  lastName: "Name",

  email: "student@example.com",

  mobile: "+91 9876543210",

  profileImage: "",

  emailVerified: true,

  mobileVerified: true,
}