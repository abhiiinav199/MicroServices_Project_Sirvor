import amqplib,{Channel} from "amqplib"

let channel: Channel
export const mail_exchange = "mail_exchange"
export const profile_exchange= "profile_exchange"

export const rabbitMQConnect= async () =>{
    try {
        const connection= await amqplib.connect("amqp://localhost")
        channel = await connection.createChannel()

        
        await channel.assertExchange(mail_exchange, "direct", {durable: true})

        await channel.assertExchange(profile_exchange, "direct", {durable: true})
        console.log("RabbitMQ connection established successfully")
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