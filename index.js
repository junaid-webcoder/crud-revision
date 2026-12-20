//const express = require("express")
import express from "express"
import ContactRoutes from "./routes/contact.route.js"
const app = express()

const PORT = process.env.PORT

// database connection
import { connectDB } from "./config/database.js"
connectDB()

console.log("hello")

//middleware
app.set('view engine', 'ejs')
app.use(express.urlencoded({extended:false}))
app.use(express.static('public'))
app.use('/', ContactRoutes)



app.listen(PORT, ()=> {
    console.log(`server start on ${PORT}`)
})