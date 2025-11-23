import React, { useState, useEffect, use } from 'react'
import { getTodos } from '../services/todoService'

import TodoCard from '../components/TodoCard'
import Column from '../components/Column'

function Dashboard() {
    const [todos, setTodos] = useState([])

    useEffect(() => {
        async function fetchTodos() {
            const data = await getTodos()
            setTodos(data)
        }
        fetchTodos()
    }, [])


    const sampleTodo = {
        title: "Sample Todo",
        description: "This is a sample todo item for demonstration purposes."
    };

    return (        
        <div className="bg-gray-100 min-h-screen p-6">
            <h1 className="text-3xl font-bold mb-4">Todo List</h1>

            <div className='flex gap-6'>
                <Column title="To Do" todos={todos} status="todo" color="blue" />
                <Column title="In Progress" todos={todos} status="in progress" color="yellow" />
                <Column title="Done" todos={todos} status="done" color="green" />
            </div>
        </div>
    );
}

export default Dashboard;