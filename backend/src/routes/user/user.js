const express = require('express')
const router = express.Router()
const auth = require('../../middleware/auth')
const db = require('../../config/db')
const bcrypt = require('bcryptjs')

router.get('/user', auth, async (req, res) => {
    try {
        const [users] = await db.query('SELECT * FROM user WHERE id = ?', [req.user.id])

        if (users.length === 0) {
            return res.status(404).json({msg: 'Not found'})
        }

        const user = users[0]
        return res.status(200).json(user)
    } catch {
        res.status(500).json({msg: 'Internal server error'})
    }
})

router.get('/users/:param', auth, async (req, res) => {
    const param = req.params.param
    try {
        let user;
        if (isNaN(param)) {
            const [users] = await db.query('SELECT * FROM user WHERE email = ?', [param])
            user = users[0]
        } else {
            const [users] = await db.query('SELECT * FROM user WHERE id = ?', [param])
            user = users[0]
        }

        if (!user) {
            return res.status(404).json({msg: 'Not found'})
        }

        return res.status(200).json(user)
    } catch {
        res.status(500).json({msg: 'Internal server error'})
    }
})

router.put('/users/:id', auth, async (req, res) => {
    const userId = req.params.id
    const {email, password, firstname, name} = req.body

    if (!email || !password || !firstname || !name)
        return res.status(400).json({msg: 'Bad parameter'})

    try {
        const [users] = await db.query('SELECT * FROM user WHERE id = ?', [userId])
        const user = users[0]

        if (!user) {
            return res.status(404).json({msg: 'Not found'})
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const [result] = await db.query('UPDATE user SET email = ?, password = ?, firstname = ?, name = ? WHERE id = ?', [email, hashedPassword, firstname, name, userId])

        const [updatedUser] = await db.query('SELECT * FROM user WHERE id = ?', [userId])
        return res.status(200).json(updatedUser[0])

    } catch {
        res.status(500).json({msg: 'Internal server error'})
    }
})

router.delete('/users/:id', auth, async (req, res) => {
    const userId = req.params.id

    try {
        const [users] = await db.query('SELECT * FROM user WHERE id = ?', [userId])
        const user = users[0]

        if (!user) {
            return res.status(404).json({msg: 'Not found'})
        }

        const [result] = await db.query('DELETE FROM user WHERE id = ?', [userId])
        return res.status(200).json({msg: `Successfully deleted record number: ${userId}`})
    } catch {
        res.status(500).json({msg: 'Internal server error'})
    }
})

module.exports = router