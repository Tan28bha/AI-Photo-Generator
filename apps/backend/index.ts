import express from "express";
import {TrainModel,GenerateImage,GenerateImagesFromPack} from "common/types"

const PORT = process.env.PORT || 8090;
const app=express();

app.get("/",(req,res)=>{
    res.send("Hello World");
})

app.listen(PORT,()=>{
    console.log("Server is running on Port 8080");
});