import { courses } from "../data/courses";
import type { Course } from "../types/course";

const SHOULD_FAIL_ONCE = false;
const SHOULD_RETURN_EMPTY = false;

let hasFailed = false;

export async function fetchCourses(): Promise<Course[]> {
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 1000);
  });

  if (SHOULD_FAIL_ONCE && !hasFailed) {
    hasFailed = true;
    throw new Error("Không thể tải khóa học. Vui lòng thử lại.");
  }

  if (SHOULD_RETURN_EMPTY) {
    return [];
  }

  return courses;
}