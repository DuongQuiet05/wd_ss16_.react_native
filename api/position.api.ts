import axiosIntance from "@/utils/axiosInstance";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getAllPosition = createAsyncThunk(
  "position/getAllPosition",
  async () => {
    const response = await axiosIntance.get("position");
    return response.data;
  }
);
