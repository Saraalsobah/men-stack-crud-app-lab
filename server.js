// imports
const express = require("express")
const app = express() 
const dotenv = require("dotenv").config() 
const mongoose = require("mongoose")
const morgan = require('morgan')
const dessertRoutes = require("./controllers/dessert.routes")
const Dessert = require("./models/Dessert")



app.use(express.static('public')) 
app.use(express.urlencoded({ extended: false }));
app.use(morgan('dev'))


async function connectToDB(){ 
    try{
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("Connected to Database")
    }
    catch(error){
        console.log("Error Occured",error)
    }
}


connectToDB()

app.use('/desserts',dessertRoutes)

app.listen(3000,()=>{
    console.log('App is working')
}) 