import { getAllPosition } from "@/api/position.api";
import { createSlice } from "@reduxjs/toolkit";
import { Position } from "../../types/index";
interface initialStateType {
  data: Position[];
  status: "ILDE" | "PENDING" | "FULFILLED" | "FAILED";
  error: string | undefined;
}

const initialState: initialStateType = {
  data: [],
  status: "ILDE",
  error: undefined,
};

const positionSlice = createSlice({
  name: "position",
  initialState,
  reducers: {},
  extraReducers(builder) {
    // builder là tham số để truy cập vào addCAse
    builder
      .addCase(
        getAllPosition.pending,
        // nhận giá trị hiện tại state và action từ client
        (state, action) => {
          // cập nhật lại giá trị state
          state.status = "PENDING";
        }
      )

      .addCase(getAllPosition.fulfilled, (state, action) => {
        state.status = "FULFILLED";
        state.data = action.payload.data;
      })

      .addCase(getAllPosition.rejected, (state, action) => {
        state.status = "FAILED";
        state.error = action.error.message;
      });
  },
});

export default positionSlice.reducer;
