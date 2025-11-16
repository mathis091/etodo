const express = require('express')
const router = express.Router()
const auth = require('../../middleware/auth')
const db = require('../../config/db')

router.get('/user/todos', auth, async (req, res) => {
    try {
        const [todos] = await db.query('SELECT * FROM todo WHERE user_id = ?', [req.user.id])

        if (todos.length === 0) {
            return res.status(404).json({msg: 'Not found'})
        }

        return res.status(200).json(todos)
    } catch {
        res.status(500).json({msg: 'Internal server error'})
    }
})

router.get('/todos', auth, async (req, res) => {
    try {
        const [todos] = await db.query('SELECT * FROM todo')

        if (todos.length === 0) {
            return res.status(404).json({msg: 'Not found'})
        }

        return res.status(200).json(todos)
    } catch {
        res.status(500).json({msg: 'Internal server error'})
    }
})

router.get('/todos/:id', auth, async (req, res) => {
    const todoId = req.params.id
    try {
        const [todos] = await db.query('SELECT * FROM todo WHERE id = ?', [todoId])

        if (todos.length === 0) {
            return res.status(404).json({msg: 'Not found'})
        }

        return res.status(200).json(todos[0])
    } catch {
        res.status(500).json({msg: 'Internal server error'})
    }
})

router.post('/todos', auth, async (req, res) => {
    const {title, description, due_time, user_id, status} = req.body

    if (!title || !description || !due_time || !user_id || !status) {
        return res.status(400).json({msg: 'Bad parameter'})
    }

    try {
        const [results] = await db.query('INSERT INTO todo (title, description, due_time, user_id, status) VALUES (?, ?, ?, ?, ?)', [title, description, due_time, user_id, status])
        const insertId = results.insertId

        const [todos] = await db.query('SELECT * FROM todo WHERE id = ?', [insertId])
        return res.status(201).json(todos[0])
    } catch {
        res.status(500).json({msg: 'Internal server error'})
    }
})

router.put('/todos/:id', auth, async (req, res) => {
    const todoId = req.params.id
    const {title, description, due_time, user_id, status} = req.body

    if (!title || !description || !due_time || !user_id || !status) {
        return res.status(400).json({msg: 'Bad parameter'})
    }

    try {
        const [todos] = await db.query('SELECT * FROM todo WHERE id = ?', [todoId])
        const todo = todos[0]

        if (!todo) {
            return res.status(404).json({msg: 'Not found'})
        }

        await db.query('UPDATE todo SET user_id = ?, title = ?, description = ?, due_time = ?, status = ? WHERE id = ?', [user_id, title, description, due_time, status, todoId])

        const [updatedTodos] = await db.query('SELECT * FROM todo WHERE id = ?', [todoId])
        return res.status(200).json(updatedTodos[0])
    } catch {
        res.status(500).json({msg: 'Internal server error'})
    }
})

router.delete('/todos/:id', auth, async (req, res) => {
    const todoId = req.params.id

    try {
        const [todos] = await db.query('SELECT * FROM todo WHERE id = ?', [todoId])
        const todo = todos[0]

        if (!todo) {
            return res.status(404).json({msg: 'Not found'})
        }

        await db.query('DELETE FROM todo WHERE id = ?', [todoId])
        return res.status(200).json({msg: `Successfully deleted record number : ${todoId}`})
    } catch {
        res.status(500).json({msg: 'Internal server error'})
    }
})

module.exports = router