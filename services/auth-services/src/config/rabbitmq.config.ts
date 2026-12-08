import amqplib,{Channel} from "amqplib"

let channel: Channel
export const mail_exchange = "mail_exchange"
export const rabbitMQConnect= async () =>{
    try {
        const connection= await amqplib.connect("amqp://localhost")
        channel = await connection.createChannel()
        await channel.assertExchange(mail_exchange, "direct", {durable: false})
        console.log("RabbitMQ connection esatblished successfully")
    } catch (error) {
        console.log("RabbitMQ connection failed", error)
    }
}


export const getRabbitMQChannel = ()=>{
    if(!channel){
        throw new Error("RabbitMQ Channel not found")
    }
    return channel
}