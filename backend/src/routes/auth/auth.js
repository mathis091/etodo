const express = require('express')
const router = express.Router()
const db = require('../../config/db')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

router.post('/register', async (req, res) => {
    const {email, password, name, firstname} = req.body

    if (!email || !password || !name || !firstname) {
        return res.status(400).json({msg: 'Bad parameter'})
    }

    try {
        const [users] = await db.query('SELECT * FROM user WHERE email = ?', [email])
        if (users.length > 0) {
            return res.status(409).json({msg: 'Account already exists'})
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        await db.query(
            'INSERT INTO user (email, password, name, firstname) VALUES (?, ?, ?, ?)',
            [email, hashedPassword, name, firstname]
        )

        const token = jwt.sign({email}, process.env.SECRET, {expiresIn: '24h'})
        res.status(201).json({token})
    } catch {
        res.status(500).json({msg: 'Internal server error'})
    }
})

module.exports = router