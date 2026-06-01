const express = require('express')
const cors = require('cors')
const app = express()


//config json response 
app.use(express.json())

//solve cors
app.use(cors({credentials: true, origin: 'http://localhost:3000'}))

//static files
app.use(express.static('public'))

//routes
const userRoutes = require('./routes/userRoutes')
app.use('/users', userRoutes)

app.listen(3000)
