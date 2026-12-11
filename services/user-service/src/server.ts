import app from "./app.js";
import dotenv from "dotenv"
import { connectDB } from "./config/connectDb.js";
dotenv.config()



const PORT = process.env.PORT || 4003;

const startServer = async () =>{
    await connectDB()
    app.listen(PORT, ()=>{
    console.log(`User service is successfully running at port number: "http://localhost:${process.env.PORT}"`)
    })
}
startServer()