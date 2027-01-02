import { getRabbitMQChannel, queue_name } from "../config/rabbitmq.config.js";
import { sendEmailService } from "../services/mail.services.js";

export const mailOtpConsumer = () => {
  const channel = getRabbitMQChannel();

  channel.consume(queue_name, async(message) => {
    if (message !== null) {
      try {
  console.log(message.content.toString());

        await sendEmailService(JSON.parse(message.content.toString()));
        channel.ack(message);
      } catch (error) {
        channel.nack(message, false, false);
      }
    }
  });
};
