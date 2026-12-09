import dotenv from "dotenv"
dotenv.config()
import app from "./app.js";
import { rabbitMQConnect } from "./config/rabbitmq.config.js";
import { mailOtpConsumer } from "./consumers/otpConsumer.js";

const PORT= process.env.PORT || 4003

const startServer = async()=>{
    try {
        await rabbitMQConnect()
        await mailOtpConsumer()
        
        app.listen(PORT, ()=>{
            console.log(`Mail service is successfully running at port number: "http://localhost:${process.env.PORT}"`)
        })
        
    } catch (error) {
        console.log(error)
    }
}
startServer()