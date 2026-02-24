import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: [],
  reducers: {
    addTask: function (state, action) {
      state.push(action.payload);
    },
    deleteTask: function (state, action) {
      return state.filter(function (task) {
        return task.id !== action.payload;
      });
    }
  }
});

export const { addTask, deleteTask } = todoSlice.actions;
export default todoSlice.reducer;