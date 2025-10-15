import { createSlice } from "@reduxjs/toolkit";
const initialState: { value: "flex" | "grid" } = {
  value: "flex",
};
const displaySlice = createSlice({
  name: "display-mode",
  initialState,
  reducers: {
    switchFlex(state) {
      state.value = "flex";
    },
    switchGrid(state) {
      state.value = "grid";
    },
  },
  extraReducers(builder) {},
});

// export ra ngoài
export default displaySlice.reducer; // làm vậy để bên ngoài hiểu đây là reducer

// export phương thức cần dùng ra
export const { switchGrid, switchFlex } = displaySlice.actions;
