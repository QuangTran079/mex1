import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Course } from "../../types/course";

type CoursesState = {
  items: Course[];
};

const initialState: CoursesState = {
  items: [],
};

const coursesSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    loadCourses(state, action: PayloadAction<Course[]>) {
      state.items = action.payload;
    },
  },
});

export const { loadCourses } = coursesSlice.actions;

export default coursesSlice.reducer;