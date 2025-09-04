import express from "express"
import mongoose from "mongoose"
import bodyParser from "body-parser"
import dotenv from "dotenv"
import route from "./routes/userRoute.js";

const app = express();
app.use(bodyParser.json());
dotenv.config();
const PORT = process.env.PORT || 5000;
const DB_URL = process.env.MongoURL;

mongoose.connect(DB_URL).then(()=>{
    console.log("Database is connected successfully");
    app.listen(PORT ,()=>{
        console.log(`Server is running on port ${PORT}`);
    });
}).catch((error)=>console.log(error));

app.use("/api/user",route);