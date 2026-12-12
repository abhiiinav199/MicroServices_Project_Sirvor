import amqplib, { Channel } from 'amqplib';

let channel: Channel;
export const profile_exchange = 'profile_exchange';
const profile_routing_key = 'profile_routing_key';
export const queue_name = 'profile_queue';
export const rabbitMQConnect = async () => {
	try {
		const connection = await amqplib.connect('amqp://localhost');
		channel = await connection.createChannel();

		await channel.assertExchange(profile_exchange, 'direct', { durable: true });

		await channel.assertQueue(queue_name, { durable: false });

		await channel.bindQueue(queue_name, profile_exchange, profile_routing_key);

		console.log('User Service RabbitMQ connection esatblished successfully');
	} catch (error) {
		console.log('RabbitMQ connection failed', error);
	}
};

export const getRabbitMQChannel = () => {
	if (!channel) {
		throw new Error('RabbitMQ Channel not found');
	}
	return channel;
};
