import type { Course } from "../types/course";

export type CourseDetails = {
  about: string;
  outcomes: string[];
  modules: {
    id: number;
    title: string;
    duration: string;
  }[];
};

export function getCourseDetails(course: Course): CourseDetails {
  return {
    about:
      `Khóa học thuộc lĩnh vực ${course.category}, được hướng dẫn bởi ` +
      `${course.instructor}. Nội dung được tổ chức từ kiến thức nền tảng ` +
      "đến bài thực hành, giúp bạn từng bước áp dụng kiến thức vào dự án.",

    outcomes: [
      `Nắm được những kiến thức chính về ${course.category}.`,
      "Thiết lập công cụ và môi trường làm việc.",
      "Thực hành qua các ví dụ từng bước.",
      "Áp dụng kiến thức vào một dự án nhỏ.",
    ],

    modules: [
      {
        id: 1,
        title: "Giới thiệu và chuẩn bị công cụ",
        duration: "15 phút",
      },
      {
        id: 2,
        title: "Kiến thức nền tảng",
        duration: "30 phút",
      },
      {
        id: 3,
        title: `Thực hành ${course.category}`,
        duration: "45 phút",
      },
      {
        id: 4,
        title: "Xây dựng dự án mẫu",
        duration: "60 phút",
      },
      {
        id: 5,
        title: "Tổng kết và hướng phát triển",
        duration: "20 phút",
      },
    ],
  };
}