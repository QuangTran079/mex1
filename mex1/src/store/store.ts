import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import coursesReducer from "./slices/coursesSlice";
import favoritesReducer from "./slices/favoritesSlice";
import learningReducer from "./slices/learningSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    courses: coursesReducer,
    favorites: favoritesReducer,
    learning: learningReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;