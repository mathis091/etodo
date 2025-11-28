import React from "react"
import {Trash2} from "lucide-react"

function TodoCard({ todo, onEdit, onDelete }) {
    function calculateProgress() {
        const now = new Date()
        const created = new Date(todo.created_at)
        const deadline = new Date(todo.due_time)
        
        if (now >= deadline) {
            return 100
        }

        const totalTime = deadline - created
        const elapsedTime = now - created

        const progress = Math.min(Math.max((elapsedTime / totalTime) * 100, 0), 100)
        return Math.round(progress)
    }


    function getProgressColor(progress) {
        const now = new Date()
        const deadline = new Date(todo.due_time)

        if (now > deadline) {
            return "bg-red-500"
        }

        if (progress < 65) return "bg-blue-500"
        if (progress < 80) return "bg-yellow-500"
        if (progress < 90) return "bg-orange-500"
        return "bg-red-500"

    }

    const due = new Date(todo.due_time)
    const progress = calculateProgress()

    return (
        <div className="bg-[#F7F7F7] p-2 border dark-border2 dark-item2 rounded-lg shadow-sm hover:shadow-md transition-shadow relative group" onClick={onEdit}>
            
            <button
                className="absolute top-2 cursor-pointer right-2 opacity-0 text-gray-500 group-hover:opacity-100 transition-opacity" 
                onClick={(e) => {
                    e.stopPropagation() 
                    onDelete(todo.id)}}
                >
                <Trash2 size={16} className="hover:text-gray-400 transition-colors"/>
            </button>

            <div className="dark-text font-semibold text-lg mb-2">
                <h3>{todo.title}</h3>
            </div>

            <p className="dark-text2 text-sm mb-3">
                {todo.description}
            </p>

            <div className="mb-2 group/progress relative">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover/progress:opacity-100 transition-opacity pointer-events-none">
                    {due.toLocaleDateString('fr-FR')}
                </div>

                <div className="h-2 bg-gray-300 rounded-full">
                    <div
                        className={`h-full ${getProgressColor(progress)} rounded-full`}
                        style={{ width: `${progress}%`}}
                    ></div>
                </div>
            </div>
        </div>
        )
    }

export default TodoCard