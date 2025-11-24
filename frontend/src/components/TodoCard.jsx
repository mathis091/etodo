import React from "react"

function TodoCard({ todo, onEdit, onDelete }) {
    return (
        <div className="bg-[#F7F7F7] p-2 border border-[#BBBBBB] rounded-lg shadow-sm hover:shadow-md transition-shadow" onClick={onEdit}>
            <div className="text-gray-800 font-semibold text-lg mb-2">
                <h3>{todo.title}</h3>
            </div>

            <p className="text-gray-600 text-sm mb-1">
                {todo.description}
            </p>
        </div>
        )
    }

export default TodoCard