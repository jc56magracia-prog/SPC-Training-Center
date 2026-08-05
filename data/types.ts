export interface Course {
  id: number
  title: string
  category: string
  shortDescription: string
  description: string
  instructor: string
  instructorRole: string
  instructorBio: string
  duration: string
  level: string
  students: number
  rating: number
  image: string
  imagePath?: string
  objectives: string[]
  modules: string[]
  requirements: string[]
  featured: boolean
  createdAt?: string

  fileName?: string
  filePath?: string
  fileUrl?: string
  fileType?: string
  fileSize?: number
}

export interface CourseForm {
  title: string
  description: string
  category: string
  instructor: string
  duration: string
  level: string
  image: string
  objectives: string
  modules: string
}

export interface Instructor {
  id: number
  name: string
  role: string
  specializations: string[]
  experience: string
  biography: string
  image?: string
  imagePath?: string | null
  active: boolean
  createdAt?: string
  updatedAt?: string
}

export interface InstructorForm {
  name: string
  role: string
  specializations: string
  experience: string
  biography: string
  active: boolean
}

export interface Testimonial {
  id: string
  name: string
  course: string
  rating: number
  review: string
  initials: string
  image: string
}

export interface ContactForm {
  fullName: string
  email: string
  subject: string
  message: string
}

export interface EnrollmentForm {
  fullName: string
  email: string
  phone: string
  selectedCourse: number | ""
  experience: string
  schedule: string
  message: string
  agreement: boolean
}

export type EnrollmentStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "completed"

export interface Enrollment {
  id: number
  userId: string
  courseId: number
  fullName: string
  email: string
  phone: string
  experience: string
  schedule: string
  message?: string
  agreement: boolean
  status: EnrollmentStatus
  createdAt: string
  courseTitle?: string
  documentName?: string
  documentSize?: number
}
