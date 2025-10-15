import { createSlice } from "@reduxjs/toolkit";
const initialState: { value: number[] } = {
  value: [],
};
const randomSlice = createSlice({
  name: "random",
  initialState,
  reducers: {
    // định nghĩa các method đồng bộ
    push(state, action) {
      state.value.push(action.payload);
    },

    reset(state) {
      state.value = [];
    },
  },

  extraReducers(builder) {},
});

// export ra ngoài
export default randomSlice.reducer; // làm vậy để bên ngoài hiểu đây là reducer

// export phương thức cần dùng ra
export const { push, reset } = randomSlice.actions;
