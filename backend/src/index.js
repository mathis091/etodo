require('dotenv').config()

const express = require('express')
const cors = require('cors')
const app = express()

app.use(express.json())
app.use(cors())

const authRoutes = require('./routes/auth/auth')
const userRoutes = require('./routes/user/user')

app.use('/', authRoutes)
app.use('/', userRoutes)

app.listen(process.env.PORT, () =>{
    console.log(`server running on port ${process.env.PORT}`)
})