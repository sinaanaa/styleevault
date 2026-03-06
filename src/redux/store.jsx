import { configureStore } from "@reduxjs/toolkit";
import wardrobeReducer from "../redux/WardrobeSlice";

export const store = configureStore({
  reducer: {
    wardrobe: wardrobeReducer
  }
});