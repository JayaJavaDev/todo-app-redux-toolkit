import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({

    name: "todo",

    initialState: {
        todos: [],
        filter: "all"
    },

    reducers: {

        getTodos: (state, action) => {
            state.todos = action.payload;
        },

        addTodo: (state, action) => {
            state.todos = [
                ...state.todos,
                action.payload
            ];
        },

        updateStatus: (state, action) => {
            state.todos = state.todos.map((todo) =>
                todo.id === action.payload.id
                    ? {
                        ...todo,
                        status: action.payload.status
                    }
                    : todo
            );
        },

        deleteTodo: (state, action) => {
            state.todos = state.todos.filter(
                (todo) => todo.id !== action.payload
            );
        },

        editTodo: (state, action) => {
            state.todos = state.todos.map((todo) =>
                todo.id === action.payload.id
                    ? {
                        ...todo,
                        todoName: action.payload.todoName,
                        todoDesc: action.payload.todoDesc
                    }
                    : todo
            );
        },

        setFilter: (state, action) => {
            state.filter = action.payload;
        }

    }

});

export const {
    getTodos,
    addTodo,
    updateStatus,
    deleteTodo,
    editTodo,
    setFilter
} = todoSlice.actions;

export default todoSlice.reducer;
