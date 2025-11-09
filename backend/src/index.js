require('dotenv').config()

const express = require('express')
const app = express()

app.use(express.json())

const authRoutes = require('./routes/auth/auth')

app.use('/', authRoutes)

app.listen(process.env.PORT, () =>{
    console.log(`server running on port ${process.env.PORT}`)
})