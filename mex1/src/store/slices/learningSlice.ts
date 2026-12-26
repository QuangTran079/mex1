import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { getUserEnrollments } from "../../data/enrollments";

type Enrollment = {
  courseId: number;
  progress: number;
};

type LearningState = {
  byEmail: Record<string, Enrollment[]>;
};

const initialState: LearningState = {
  byEmail: {
    "student@example.com": getUserEnrollments("student@example.com"),
    "student2@example.com": getUserEnrollments("student2@example.com"),
  },
};

const learningSlice = createSlice({
  name: "learning",
  initialState,
  reducers: {
    enrollCourse(
      state,
      action: PayloadAction<{
        email: string;
        courseId: number;
      }>,
    ) {
      const { courseId } = action.payload;
      const email = action.payload.email.toLowerCase();

      if (!state.byEmail[email]) {
        state.byEmail[email] = [];
      }

      const alreadyEnrolled = state.byEmail[email].some(
        (item) => item.courseId === courseId,
      );

      if (!alreadyEnrolled) {
        state.byEmail[email].push({
          courseId,
          progress: 0,
        });
      }
    },
  },
});

export const { enrollCourse } = learningSlice.actions;

export default learningSlice.reducer;