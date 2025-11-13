const express = require('express')
const router = express.Router()
const auth = require('../../middleware/auth')
const db = require('../../config/db')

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

module.exports = router