import { configureStore } from "@reduxjs/toolkit";
import couterSlice from "../slices/counter.slice";
import positionSlice from "../slices/position.slice";
import randomSlice from "../slices/random.slice";
// khởi tạo store cho toàn ứng dụng
export const store = configureStore({
  reducer: {
    couter: couterSlice,
    random: randomSlice,
    position: positionSlice,
  },
});

export type AppStore = typeof store;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = AppStore["dispatch"];
