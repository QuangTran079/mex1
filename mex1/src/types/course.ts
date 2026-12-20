export type Course = {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  lessons: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  instructor: string;
  price: number;
};