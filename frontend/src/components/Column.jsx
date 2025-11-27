import React from "react"
import TodoCard from "./TodoCard"
import { Ellipsis } from "lucide-react";

function Column({ title, todos, status, color, onAddClick, onEditClick, onDeleteClick }) {
    const filteredTodos = todos.filter(todo => todo.status === status)

    const getBorderColor = (color) => {
        switch(color) {
            case 'blue':
                return 'bg-blue-500'
            case 'yellow':
                return 'bg-yellow-500'
            case 'green':
                return 'bg-green-500'
            default:
                return 'bg-gray-500'
        }
    }

    return (
        <div className="dark-item rounded-lg p-4 border dark-border2 flex flex-col min-w-full lg:min-w-[300px] md:min-w-[300px] max-w-[300px]">
            <div className="flex items-center mb-4 justify-between">
                <div className="flex items-center gap-3">
                    <div className={`h-8 w-2 rounded-full ${getBorderColor(color)}`}></div>
                    <h2 className="text-xl font-bold dark-text flex">{title}</h2>
                    <span className="bg-gray-200 dark-item3 text-gray-600 px-2 py-1 rounded-full text-sm font-medium">
                        {filteredTodos.length}
                    </span>
                </div>
                <Ellipsis className="text-gray-500 cursor-pointer"/>
            </div>

            <div className='flex flex-col gap-3 mb-4'>
                {filteredTodos.map(todo => (
                <TodoCard key={todo.id} todo={todo} onEdit={() => onEditClick(todo)} onDelete={() => onDeleteClick(todo.id)} />
                ))}
            </div>

            <button 
                className="border-2 border-dashed dark-border2 rounded-lg py-3 text-gray-500 text-center cursor-pointer"
                onClick={onAddClick}
            >
                + Add Task
            </button>
        </div>
    )
}

export default Column