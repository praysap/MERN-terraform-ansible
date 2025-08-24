// Add at the top of server.js
const { metricsMiddleware, metricsEndpoint } = require('./middleware/metrics');

const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()
PORT = process.env.PORT
const conn = require('./conn')
app.use(express.json())
app.use(cors())

// Add middleware before routes
app.use(metricsMiddleware);

const tripRoutes = require('./routes/trip.routes')

app.use('/trip', tripRoutes) // http://localhost:3001/trip --> POST/GET/GET by ID

app.get('/hello', (req,res)=>{
    res.send('Hello World!')
})

app.listen(PORT, ()=>{
    console.log(`Server started at http://localhost:${PORT}`)
})

// Add metrics endpoint
app.get('/metrics', metricsEndpoint);
