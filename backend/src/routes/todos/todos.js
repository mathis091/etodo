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

module.exports = router