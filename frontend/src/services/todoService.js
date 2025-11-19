import api from './api'

export const getTodos = async () => {
    try {
        const response = await api.get('/user/todos')
        return response.data
    } catch (error) {
        if (error.response?.status === 404) {
            return []
        }
        console.error("err lors de la recuperation des todos de l'utilisateur :", error)
        throw error
    }
}

export const getTodoById = async (id) => {
    try {
        const response = await api.get(`/todos/${id}`)
        return response.data
    } catch (error) {
        if (error.response?.status === 404) {
            return null
        }
        console.error("err lors de la recuperation du todo par id :", error)
        throw error
    }
}

export const createTodo = async (todoData) => {
    try {
        const response = await api.post('/todos', todoData)
        return response.data
    } catch (error) {
        console.error("err lors de la creation du todo :", error)
        throw error
    }
}

export const updateTodo = async (id, todoData) => {
    try {
        const response = await api.put(`/todos/${id}`, todoData)
        return response.data
    } catch (error) {
        console.error("err lors de la mise a jour du todo :", error)
        throw error
    }
}

export const deleteTodo = async (id) => {
    try {
        const response = await api.delete(`/todos/${id}`)
        return response.data
    } catch (error) {
        if (error.response?.status === 404) {
            return null
        }
        console.error("err lors de la suppression du todo :", error)
        throw error
    }
}