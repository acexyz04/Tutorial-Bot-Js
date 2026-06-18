const {Client, GatewayIntentBits} = require("discord.js");
const client = new Client({intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
]});

const Token = "DEIN_TOKEN_HIER";

client.once("ready", () => {
    console.log("bot ist online!");
})

client.login(Token);
