import amqplib from "amqplib"

export const rabbitMQConnect= async () =>{
    try {
        const connection= await amqplib.connect("amqp://localhost")
        const channel = await connection.createChannel()
        console.log("RabbitMQ connection esatblished successfully")
    } catch (error) {
        console.log("RabbitMQ connection failed", error)
    }
}