import { createSlice } from "@reduxjs/toolkit";

const wardrobeSlice = createSlice({
  name: "wardrobe",
  initialState: {
    items: []
  },
  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload);
    },
    deleteItem: (state, action) => {
      state.items = state.items.filter(
        item => item.id !== action.payload
      );
    }
  }
});

export const { addItem, deleteItem } = wardrobeSlice.actions;
export default wardrobeSlice.reducer;