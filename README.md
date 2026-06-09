# DSB Slack Bot

A small Slack bot built with Node.js and Slack Bolt in Socket Mode.

## Commands

| Command | Description |
| --- | --- |
| `/dsb-ping` | Check bot latency. |
| `/dsb-help` | Show the command list. |
| `/dsb-catfact` | Get a random cat fact. |
| `/dsb-joke` | Get a random joke. |
| `/dsb-8ball <question>` | Ask the magic 8-ball a question. |
| `/dsb-compliment` | Get a wholesome compliment. |
| `/dsb-roll [dice]` | Roll dice, such as `d20`, `2d6`, or empty for `1d6`. |

## Requirements

- Node.js 18 or newer
- A Slack app with Socket Mode enabled
- A Slack bot token
- A Slack app-level token with Socket Mode permissions

## Local setup

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```bash
SLACK_BOT_TOKEN=xoxb-your-bot-token
SLACK_APP_TOKEN=xapp-your-app-token
```

Start the bot:

```bash
npm start
```

If startup succeeds, you should see:

```text
DSB Slack Bot is running (Socket Mode)
```

## Slack app setup

In your Slack app settings:

1. Enable Socket Mode.
2. Add the slash commands listed above.
3. Install or reinstall the app to your workspace after changing commands or scopes.
4. Test commands by typing them manually in Slack.

## Troubleshooting

If a command does not appear in autocomplete, try typing it manually first. Slack command autocomplete can lag behind app configuration changes.

If replies fail with DNS errors like `ENOTFOUND slack.com` or `ENOTFOUND hooks.slack.com`, the issue is local network or DNS connectivity to Slack.
