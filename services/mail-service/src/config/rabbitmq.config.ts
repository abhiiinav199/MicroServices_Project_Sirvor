import amqplib,{Channel} from "amqplib"

let channel: Channel
 const mail_exchange = "mail_exchange"
 const mail_routing_key= "mail_routing_key"
export const queue_name= "mail_queue"
 
export const rabbitMQConnect= async () =>{
    try {
        const connection= await amqplib.connect("amqp://localhost")
        channel = await connection.createChannel()
        await channel.assertExchange(mail_exchange, "direct", {durable: true})
        await channel.assertQueue(queue_name, {durable: false})
        await channel.bindQueue(queue_name, mail_exchange, mail_routing_key)
        console.log("Mail Service RabbitMQ connection esatblished successfully")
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