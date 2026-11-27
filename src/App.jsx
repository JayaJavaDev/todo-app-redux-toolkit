import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

import Header from "./components/Header.jsx";
import Main from "./components/main.jsx";

import {
    getTodos,
    addTodo as addTodoAction,
    editTodo,
    updateStatus,
    deleteTodo as deleteTodoAction
} from "./Slices/todoslice.jsx";

import "./App.css";

const API_URL = "https://6b05b43edb01cf463608f738.mockapi.io/api/todos";

function App() {
    const dispatch = useDispatch();
    const todos = useSelector((state) => state.todo.todos);

    useEffect(() => {
        axios.get(API_URL)
            .then((response) => {
                dispatch(getTodos(response.data));
            })
            .catch((error) => {
                console.log("GET ERROR:", error);
            });
    }, [dispatch]);

    const addTodo = async (name, desc) => {
        try {
            const response = await axios.post(API_URL, {
                todoName: name,
                todoDesc: desc,
                status: "Not Completed"
            });

            dispatch(addTodoAction(response.data));
            return true;

        } catch (error) {
            console.log("POST ERROR:", error);
            return false;
        }
    };

    const updateTodo = async (id, name, desc) => {
        try {
            const response = await axios.put(`${API_URL}/${id}`, {
                todoName: name,
                todoDesc: desc
            });

            dispatch(editTodo({
                id,
                todoName: response.data.todoName,
                todoDesc: response.data.todoDesc
            }));

            return true;

        } catch (error) {
            console.log("EDIT ERROR:", error);
            return false;
        }
    };

    const updateTodoStatus = async (status, id) => {
        try {
            const response = await axios.put(`${API_URL}/${id}`, {
                status
            });

            dispatch(updateStatus({
                id,
                status: response.data.status
            }));

        } catch (error) {
            console.log("STATUS ERROR:", error);
        }
    };

    const deleteTodo = async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`);
            dispatch(deleteTodoAction(id));

        } catch (error) {
            console.log("DELETE ERROR:", error);
        }
    };

    return (
        <div className="container">

            <h1 className="app-title">
                The To-Do Suite ✧
            </h1>

            <Header addTodo={addTodo} />

            <Main
                todos={todos}
                updateTodo={updateTodo}
                updateTodoStatus={updateTodoStatus}
                deleteTodo={deleteTodo}
            />

        </div>
    );
}

export default App;
