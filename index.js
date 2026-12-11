require('dotenv').config()
const express = require('express')

const app = express()

app.get('/', (req, res) => {
    res.send("Hello World!")
})

app.get('/login', (req, res) => {
    res.send('<h1>Login dashboard</h1>')
})

app.listen(process.env.PORT, () => {
    console.log("PORT is listening at PORT 2000")
})