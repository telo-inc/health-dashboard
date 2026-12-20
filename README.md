# Your Apple Health dashboard, built by your AI

A private health dashboard that your AI fills with your own Apple Health data: sleep, recovery,
training, body and food on one page, with one plain sentence at the top about today.

No export files and no code to write. Your Apple Watch and iPhone keep recording, [telo](https://telo.health)
keeps the history in sync, and your AI reads it and rebuilds the page whenever you ask.

![Today](assets/dashboard.png)
![Training](assets/dashboard-training.png)

Open `index.html` right now to see it with sample numbers. Each tab fits one screen at any window size. The arrow keys move between tabs, and
the space bar starts a tour through them.

On top it shows three estimates worked out from your own numbers:

- **Readiness**, out of 100, from your HRV and resting heart rate against your own baseline, last
  night's sleep and your recent training load.
- **Energy left**, what the night gave you minus what today has used so far.
- **Fitness age**, the age your VO2 max is average for.

They are a quick read of the day, not a measurement, and the formulas are in the page for anyone
to read or change.

## What you need

- An iPhone with Apple Health data (an Apple Watch makes it much richer).
- The telo app. It is the bridge between Apple Health and your AI.
- An AI agent on your computer: Claude Code, Codex (the agent that comes with ChatGPT) or Cursor.
  Any other agent that can edit files and connect to an MCP server works too.

## Set it up

**1. Install telo on your iPhone** and follow the app until it says your history is sent.

[Get telo on the App Store](https://telo.health/get?c=github-dashboard)

**2. Download this folder** (Code → Download ZIP) and open the zip. You get a folder called
`health-dashboard-main`, usually in Downloads.

**3. Add telo to your agent.** Open the Terminal app and paste the line for yours.

```bash
# Claude Code
claude mcp add --transport http --scope user telo https://telo.health/mcp

# ChatGPT (Codex)
codex mcp add telo --url https://telo.health/mcp
codex mcp login telo
```

**4. Open this folder in your agent**, in the same Terminal window:

```bash
cd ~/Downloads/health-dashboard-main
claude        # or: codex
```

**5. Sign in to telo.** In Claude Code, type `/mcp`, choose telo and authenticate: your browser
opens, sign in with the same email you used in the app. In Codex, `codex mcp login telo` already
did this.

Cursor and other assistants: [connection guides](https://telo.health/guides).

**6. Paste this:**

```
Set up my dashboard.
```

Your agent asks your name and goal, reads your last 14 days and opens the page.

## Every morning

```
Refresh my dashboard.
```

## Make it yours

The page is one HTML file and it belongs to you. Ask for anything:

```
Add a card with my running pace for the last 8 weeks.
Make it dark by default and change the green to blue.
Add a tab that compares this month with the same month last year.
```

## Your data

Your numbers are written to `data.js` in this folder, on your computer. The page makes no network
request. `data.js` is in `.gitignore`, so it is never committed if you fork this.

telo stores the history your iPhone sends so your AI can read it. You can delete your account and
everything in it from the app. [Privacy](https://telo.health/privacy).

## Good to know

- telo Free reads the last 7 days, so the dashboard shows a week. telo Pro reads your full history.
- The page shows what your AI last wrote. It updates when you ask for a refresh.
- This is not medical advice. It describes your own data; a professional is the right person for
  anything that worries you.

MIT licensed. The typeface is Archivo, under the SIL Open Font License (`assets/archivo-OFL.txt`). Not affiliated with Apple, Anthropic, OpenAI or Cursor.
