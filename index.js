const express=require('express')
const cors=require('cors')
require('dotenv').config()
require('./config/db')

const route=require('./allRoutes/route')


const server=express()
server.use(cors())
server.use(express.json())


server.use(route)

const PORT=process.env.PORT

server.get('/',(req,res)=>{
    res.status(200).send(`<h1>Server Started...</h1>`)
})

server.listen(PORT,()=>{
    console.log("Server Started...");
    
})