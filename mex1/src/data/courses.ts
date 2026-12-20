import type { Course } from "../types/course";

export const courses: Course[] = [
  {
    id: 1,
    title: "Complete React Developer Course 2024",
    description: "Master React.js from scratch with hands-on projects.",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop",
    category: "Frontend",
    lessons: 42,
    level: "Beginner",
    instructor: "Sarah Wilson",
    price: 89,
  },
  {
    id: 2,
    title: "Advanced Node.js & Microservices",
    description: "Build scalable backend systems with Node.js.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop",
    category: "Backend",
    lessons: 35,
    level: "Advanced",
    instructor: "Mike Chen",
    price: 99,
  },
  {
    id: 3,
    title: "UI/UX Design Masterclass",
    description: "Design beautiful interfaces and user experiences.",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop",
    category: "Design",
    lessons: 28,
    level: "Intermediate",
    instructor: "Jessica Lee",
    price: 79,
  },
  {
    id: 4,
    title: "DevOps Zero to Hero",
    description: "Master CI/CD, Docker, Kubernetes, and AWS.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop",
    category: "DevOps",
    lessons: 50,
    level: "Intermediate",
    instructor: "David Miller",
    price: 129,
  },
  {
    id: 5,
    title: "SwiftUI Masterclass",
    description: "Build beautiful iOS apps with Apple's latest framework.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format&fit=crop",
    category: "Mobile",
    lessons: 38,
    level: "Intermediate",
    instructor: "Sarah Wilson",
    price: 89,
  },
  {
    id: 6,
    title: "Docker & Kubernetes Practical Guide",
    description: "Learn containerization and orchestration for developers.",
    image:
      "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800&auto=format&fit=crop",
    category: "DevOps",
    lessons: 40,
    level: "Advanced",
    instructor: "David Miller",
    price: 119,
  },
  {
    id: 7,
    title: "Figma to React",
    description: "Convert Figma designs into responsive React pages.",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&auto=format&fit=crop",
    category: "Frontend",
    lessons: 18,
    level: "Intermediate",
    instructor: "Jessica Lee",
    price: 59,
  },
  {
    id: 8,
    title: "Cybersecurity Fundamentals",
    description: "Learn the basics of network security and data protection.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop",
    category: "Security",
    lessons: 30,
    level: "Beginner",
    instructor: "Alan Turing",
    price: 89,
  },
];

// export const favoriteCourseIds: number[] = [2, 5, 7];

// export const enrolledCourseIds: number[] = [1, 2, 3, 4];