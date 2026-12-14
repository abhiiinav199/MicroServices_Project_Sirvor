import { getRabbitMQChannel, profile_exchange } from "../config/rabbitmq.config.js"


export const sendProfileMessageProducer = (data: any) =>{

    const channel = getRabbitMQChannel()

    channel.publish(profile_exchange, "profile_routing_key", Buffer.from(JSON.stringify(data)))

}