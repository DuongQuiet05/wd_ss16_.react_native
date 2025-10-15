import { createSlice } from "@reduxjs/toolkit";
const initialState: { value: number } = {
  value: 0,
};
const counterSlice = createSlice({
  name: "counter",
  initialState,
  // đồng bộ xử lý ở đây
  reducers: {
    // định nghĩa các method đồng bộ
    increase(state) {
      state.value += 1;
      console.log("state", state);
    },

    decrease(state) {
      state.value -= 1;
    },
  },

  // xử lý bất đb ở đây
  extraReducers(builder) {},
});

// export ra ngoài
export default counterSlice.reducer; // làm vậy để bên ngoài hiểu đây là reducer

// export phương thức cần dùng ra
export const { decrease, increase } = counterSlice.actions;
