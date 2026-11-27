import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../Slices/todoslice.jsx";

export const store = configureStore({
    reducer: {
        todo: todoReducer
    }
});
