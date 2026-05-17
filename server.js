/*
Added this to resolve the DNS lookup issue in windows OS
*/
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

//import dependencies
const express = require("express");
const app = express();
require("dotenv").config();
const PORT = process.env.PORT;
const { MongoClient } = require("mongodb");
const uri = process.env.MONGO_URI;
let db;


//middleware 


//function to establish a connection with mongodb
async function connectToDB() {
    try {
        if(db) return db;//dont establish a connection, mongodb is connected already
        const client = new MongoClient(uri);
        await client.connect();
        db=client.db();//returns the ref of db object
        console.log("Database connection has been made.");
    } catch (error) {
        console.log(error);
        throw new Error("Failed to connect to the database.");
    }
}

//route
app.get("/",async (req, res, next)=>{
      try {
        await connectToDB();
        res.json("Successfully connected to the database!");
    } catch (error) {
        next(error);//pass on the error to genric error handler in middleware
    }
})

//middleware- error handler should be places after routes
//generic error handler, gets called when there is an error in a route
app.use((error, req, res, next) => {
    res.status(500).json({
        "error": error.message
    })
});

//start the application
app.listen(PORT, () => {
    console.log(`Application listening on PORT: ${PORT}`);
})

