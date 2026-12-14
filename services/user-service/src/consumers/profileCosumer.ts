import { getRabbitMQChannel, queue_name } from "../config/rabbitmq.config.js";
import { createUserProfileService } from "../services/profile.service.js";

export const profileConsumer = () => {
  const channel = getRabbitMQChannel();

  channel.consume(queue_name, async(message) => {
    if (message !== null) {
      try {
        await createUserProfileService(JSON.parse(message.content.toString()));
        channel.ack(message);
      } catch (error) {
         console.error("Profile consumer error:", error);
       channel.nack(message, false, false);
      }
    }
  });
};
