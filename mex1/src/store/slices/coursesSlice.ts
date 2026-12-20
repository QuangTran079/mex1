import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchCourses } from "../../services/courseService";
import type { Course } from "../../types/course";

type CoursesState = {
  items: Course[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};

const initialState: CoursesState = {
  items: [],
  status: "idle",
  error: null,
};

export const loadCourses = createAsyncThunk<
  Course[],
  void,
  {
    state: { courses: CoursesState };
    rejectValue: string;
  }
>(
  "courses/loadCourses",
  async (_, { rejectWithValue }) => {
    try {
      const courses = await fetchCourses();
      return courses;
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Đã xảy ra lỗi khi tải khóa học.";

      return rejectWithValue(message);
    }
  },
  {
    condition: (_, { getState }) => {
      const { status } = getState().courses;

      return status === "idle" || status === "failed";
    },
  },
);

const coursesSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadCourses.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loadCourses.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
        state.error = null;
      })
      .addCase(loadCourses.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Không thể tải khóa học.";
      });
  },
});

export default coursesSlice.reducer;