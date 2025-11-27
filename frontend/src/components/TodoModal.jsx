import React, { useState, useEffect } from 'react'

function TodoModal({ isOpen, onClose, onSave, todo, initialStatus = 'todo' }) {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [dueTime, setDueTime] = useState('')
    const [status, setStatus] = useState('todo')

    useEffect(() => {
        if (todo) {
            setTitle(todo.title)
            setDescription(todo.description || '')
            const date = new Date(todo.due_time)
            const formattedDate = date.toISOString().slice(0, 10)
            setDueTime(formattedDate)
            setStatus(todo.status)
        } else {
            setTitle('')
            setDescription('')
            setDueTime('')
            setStatus(initialStatus)
        }
    }, [todo, isOpen, initialStatus])

    const handleSubmit = (e) => {
        e.preventDefault()
        
        if (!title.trim()) {
            alert('Le titre est obligatoire')
            return
        }

        if (!description.trim()) {
            alert('La description est obligatoire')
            return
        }

        const formattedDueTime = `${dueTime}T23:59:59`
        
        const todoData = {
            title: title.trim(),
            description: description.trim(),
            due_time: formattedDueTime,
            status
        }
        
        if (todo) {
            todoData.id = todo.id
            todoData.user_id = todo.user_id
        }
        
        onSave(todoData)
        
        onClose()
    }

    if (!isOpen) return null

    return (
        <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >
            {/* Container du modal */}
            <div 
                className="dark-item4 rounded-lg shadow-xl p-4 md:p-6 w-full max-w-md max-h-[85vh]"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-800 dark-text">
                        {todo ? 'Éditer le todo' : 'Nouveau todo'}
                    </h2>
                    <button 
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-2xl"
                    >
                        ✕
                    </button>
                </div>

                {/* Formulaire */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Titre */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark-text2 mb-1">
                            Titre *
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-4 py-2 border dark-border2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Ex: Finir le projet"
                            required
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark-text2 mb-1">
                            Description *
                        </label>
                        <textarea
                            required
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full px-4 py-2 border dark-border2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            rows="3"
                            placeholder="Description de la tâche..."
                        />
                    </div>

                    {/* Date d'échéance */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark-text2 mb-1">
                            Date d'échéance *
                        </label>
                        <input
                            type="date"
                            value={dueTime}
                            onChange={(e) => setDueTime(e.target.value)}
                            className="w-full px-4 py-2 border dark-text2 dark-border2 rounded-lg focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    {/* Statut */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark-text2 mb-1">
                            Statut
                        </label>
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="w-full px-4 py-2 border dark-text2 dark-border2 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="todo">To Do</option>
                            <option value="in progress">In Progress</option>
                            <option value="done">Done</option>
                        </select>
                    </div>

                    {/* Boutons */}
                    <div className="flex gap-3 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 cursor-pointer px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                        >
                            Annuler
                        </button>
                        <button
                            type="submit"
                            className="flex-1 cursor-pointer px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                        >
                            Enregistrer
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default TodoModal