require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

(async () => {
  await app.start();
  console.log("bot is running!");
})();

app.command("/ps-help", async ({ command, ack, respond }) => {
    await ack();
    await respond({ text: "Available commands: \n /ps-ping - Check bot Latency \n /ps-random - Choose a random number \n /ps-help - Show available commands "})
});

app.command("/ps-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

app.command("/ps-random", async ({ command, ack, respond }) => {
    await ack();
    input = command.text;

    const randomNumber = Math.floor(Math.random() * 100 + 1);
    await respond({ text: `Your random number is ${randomNumber}` });
});
