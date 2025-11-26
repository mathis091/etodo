import React, { useState, useEffect, use } from 'react'
import { getTodos, createTodo, updateTodo, deleteTodo } from '../services/todoService'

import TodoCard from '../components/TodoCard'
import Column from '../components/Column'
import TodoModal from '../components/TodoModal'

function Dashboard() {
    const [todos, setTodos] = useState([])
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingTodo, setEditingTodo] = useState(null)

    useEffect(() => {
        async function fetchTodos() {
            const data = await getTodos()
            setTodos(data)
        }
        fetchTodos()
    }, [])

    const handleAddClick = () => {
        setEditingTodo(null)
        setIsModalOpen(true)
    }

    const handleEditClick = (todo) => {
        setEditingTodo(todo)
        setIsModalOpen(true)
    }

    const handleSaveTodo = async (todoData) => {
        if (editingTodo) {
            const updatedTodo = await updateTodo(editingTodo.id, todoData)
            setTodos(todos.map(todo => todo.id === updatedTodo.id ? updatedTodo : todo))
        } else {
            const user_id = todos.length > 0 ? todos[0].user_id : 1
            const newTodo = await createTodo({
                ...todoData,
                user_id: user_id
            })
            setTodos([...todos, newTodo])
        }
    }

    const handleDeleteTodo = async (todoId) => {
        if (!window.confirm('Voulez-vous vraiment supprimer ce todo ?')) {
            return
        }
        await deleteTodo(todoId)
        setTodos(todos.filter(todo => todo.id !== todoId))
    }

    return (        
        <div className="bg-gray-100 min-h-screen p-6">
            <h1 className="text-3xl font-bold mb-4 text-center md:text-left lg:text-left">Todo List</h1>

            <div className='flex flex-col lg:flex-row md:flex-row gap-6 overflow-x-auto scrollbar-hide pb-2'>
                <Column title="To Do" todos={todos} status="todo" color="blue" onAddClick={handleAddClick} onEditClick={handleEditClick} onDeleteClick={handleDeleteTodo}/>
                <Column title="In Progress" todos={todos} status="in progress" color="yellow" onAddClick={handleAddClick} onEditClick={handleEditClick} onDeleteClick={handleDeleteTodo} />
                <Column title="Done" todos={todos} status="done" color="green" onAddClick={handleAddClick} onEditClick={handleEditClick} onDeleteClick={handleDeleteTodo} />
            </div>

            <TodoModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveTodo}
                todo={editingTodo}
            />
        </div>
    );
}

export default Dashboard;