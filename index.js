const { Client } = require('discord.js-selfbot-v13');
const client = new Client({ checkUpdate: false });

client.on('ready', () => {
  console.log(`${client.user.tag} is now online forever!`);
  client.user.setPresence({ status: 'online' });
});

client.login(process.env.TOKEN);