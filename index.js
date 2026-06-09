require("dotenv").config();
const { App } = require("@slack/bolt");
const axios = require("axios");

// ============================================================
// App Initialization (Socket Mode)
// ============================================================
const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true,
});

const pickRandom = (items) => items[Math.floor(Math.random() * items.length)];

const compliments = [
  "You're the kind of person who makes a channel better just by showing up.",
  "Your debugging aura is unusually powerful today.",
  "You have excellent taste in slash commands.",
  "Your commits probably pass CI on the first try.",
  "You bring main-character energy to this workspace.",
  "Somewhere, a rubber duck is proud of you.",
];

const eightBallAnswers = [
  "It is certain.",
  "Without a doubt.",
  "Signs point to yes.",
  "Ask again after snacks.",
  "Reply hazy, try again.",
  "My sources say no.",
  "Outlook not so good.",
  "The vibes are complicated.",
];

// ============================================================
// Slash Command: /dsb-ping
// Returns the round-trip latency of the bot in milliseconds.
// ============================================================
app.command("/dsb-ping", async ({ ack, respond }) => {
  const start = Date.now();
  await ack();
  try {
    await respond(`Pong! Latency: ${Date.now() - start}ms`);
  } catch (error) {
    console.error("Error in /dsb-ping:", error.message);
  }
});

// ============================================================
// Slash Command: /dsb-help
// Lists all available commands with descriptions.
// ============================================================
app.command("/dsb-help", async ({ ack, respond }) => {
  await ack();
  const helpText =
    "*Available Commands:*\n" +
    "• `/dsb-ping` - Check bot latency\n" +
    "• `/dsb-help` - Show this help message\n" +
    "• `/dsb-catfact` - Get a random cat fact\n" +
    "• `/dsb-joke` - Get a random joke\n" +
    "• `/dsb-8ball <question>` - Ask the magic 8-ball\n" +
    "• `/dsb-compliment` - Get a wholesome compliment\n" +
    "• `/dsb-roll [dice]` - Roll dice like `2d6` or `d20`";
  try {
    await respond(helpText);
  } catch (error) {
    console.error("Error in /dsb-help:", error.message);
  }
});

// ============================================================
// Slash Command: /dsb-catfact
// Fetches a random cat fact from the catfact.ninja API.
// ============================================================
app.command("/dsb-catfact", async ({ ack, respond }) => {
  await ack();
  try {
    const response = await axios.get("https://catfact.ninja/fact");
    const { fact } = response.data;
    await respond(`:cat: *Random Cat Fact:*\n${fact}`);
  } catch (error) {
    console.error("Error in /dsb-catfact:", error.message);
    await respond(
      ":warning: Sorry, I couldn't fetch a cat fact right now. Please try again later."
    );
  }
});

// ============================================================
// Slash Command: /dsb-joke
// Fetches a random joke from the official-joke-api.
// ============================================================
app.command("/dsb-joke", async ({ ack, respond }) => {
  await ack();
  try {
    const response = await axios.get(
      "https://official-joke-api.appspot.com/random_joke"
    );
    const { setup, punchline } = response.data;
    await respond(`*Here's a joke for you:*\n${setup}\n\n||${punchline}||`);
  } catch (error) {
    console.error("Error in /dsb-joke:", error.message);
    await respond(
      ":warning: Sorry, I couldn't fetch a joke right now. Please try again later."
    );
  }
});

app.command("/dsb-8ball", async ({ ack, command, respond }) => {
  await ack();
  const question = command.text.trim();
  const answer = pickRandom(eightBallAnswers);

  if (!question) {
    await respond(":8ball: Ask me a question, like `/dsb-8ball will my code work?`");
    return;
  }

  await respond(`:8ball: *${question}*\n${answer}`);
});

app.command("/dsb-compliment", async ({ ack, respond }) => {
  await ack();
  await respond(`:sparkles: ${pickRandom(compliments)}`);
});

app.command("/dsb-roll", async ({ ack, command, respond }) => {
  await ack();
  const input = command.text.trim() || "1d6";
  const match = input.match(/^(\d*)d(\d+)$/i);

  if (!match) {
    await respond(":game_die: Use dice notation like `/dsb-roll d20` or `/dsb-roll 2d6`.");
    return;
  }

  const count = Number(match[1] || 1);
  const sides = Number(match[2]);

  if (count < 1 || count > 20 || sides < 2 || sides > 1000) {
    await respond(":game_die: Please roll between 1 and 20 dice with 2 to 1000 sides each.");
    return;
  }

  const rolls = Array.from({ length: count }, () => Math.floor(Math.random() * sides) + 1);
  const total = rolls.reduce((sum, roll) => sum + roll, 0);

  await respond(`:game_die: Rolled *${input.toLowerCase()}*: ${rolls.join(" + ")} = *${total}*`);
});

// ============================================================
// Start the app
// ============================================================
(async () => {
  try {
    await app.start();
    console.log("⚡️ DSB Slack Bot is running (Socket Mode)");
  } catch (error) {
    console.error("Failed to start the app:", error.message);
    process.exit(1);
  }
})();
