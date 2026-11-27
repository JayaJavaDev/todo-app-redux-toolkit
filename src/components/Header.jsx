import { useState } from "react";

function Header({ addTodo }) {

    const [todoName, setTodoName] = useState("");
    const [todoDesc, setTodoDesc] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!todoName.trim() || !todoDesc.trim()) {
            alert("Please enter Todo Name and Description!");
            return;
        }

        const success = await addTodo(todoName, todoDesc);

        if (success) {
            setTodoName("");
            setTodoDesc("");
        }
    };

    return (
        <form className="header" onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Todo Name"
                value={todoName}
                onChange={(e) => setTodoName(e.target.value)}
            />

            <input
                type="text"
                placeholder="Todo Description"
                value={todoDesc}
                onChange={(e) => setTodoDesc(e.target.value)}
            />

            <button type="submit" className="add-btn">
                + Add Todo
            </button>

        </form>
    );
}

export default Header;