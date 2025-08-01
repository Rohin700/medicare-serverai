/*
    npm i node
    npm i express
    npm i express-fileupload
    npm i cloudinary
    npm i cors
    npm i nodemon
    npm i mongo
    npm i mongoose

    npm install @google/generative-ai
    npm install jsonwebtoken
    npm i dotenv
*/ 

var express = require("express");
var fileUploader = require("express-fileupload");
var app = express();
var cors = require("cors");
var mongoose = require("mongoose");
var dotenv = require("dotenv");
var env = dotenv.config();
console.log(process.env.SEC_KEY);

app.use(express.urlencoded({extended : true}));
app.use(cors());
app.use(express.json());
app.use(fileUploader());


let MongoDBAtlasURl = process.env.MONGO_ATLAS_URL;
mongoose.connect(MongoDBAtlasURl)
.then(()=>{
    console.log("Atlas(Mongo db) Connected");
}).catch((err)=>{
    console.log(err.message);
})

var recipientRoute = require("./route/recipientRoute");

app.listen(3000,function(){
    console.log("Ai : Server Started at 3000")
})

app.use("/recipient",recipientRoute);


app.use("/",(req,resp)=>{
    resp.send("Welcome to Ai Server Sir");
    console.log("Welcome to Ai Server Sir");
})
