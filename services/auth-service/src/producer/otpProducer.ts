import { getRabbitMQChannel, mail_exchange } from "../config/rabbitmq.config.js"


export const sendOtpMessageProducer = (data: any) =>{

    const channel = getRabbitMQChannel()

    channel.publish(mail_exchange, "mail_routing_key", Buffer.from(JSON.stringify(data)))

}