# website1.2

A React website set up with two design tools for Claude Code:

- **Astryx**: Meta's open-source design system (React components and themes). See https://astryx.atmeta.com
- **Hallmark**: a design skill that stops Claude from making generic, "AI-looking" pages. See https://www.usehallmark.com

Everything is already configured in this repo. Claude Code picks it up automatically when you open this folder.

## What's in here

| Path | What it is |
| --- | --- |
| `src/` | The website's code (start with `src/App.tsx`) |
| `src/astryx-themes.ts` | The Astryx theme (currently "neutral") |
| `.claude/CLAUDE.md` | Instructions that teach Claude how to use Astryx |
| `.claude/skills/hallmark/` | The Hallmark design skill |
| `.claude/settings.json` | Turns on the Astryx plugin for Claude Code |
| `.mcp.json` | Connects Claude Code to the Astryx MCP server |

## First-time setup on your computer

You only do this once.

1. **Install Node.js** (version 22 or newer) from https://nodejs.org, choosing the LTS version.
2. **Install Git**. On Mac, type `git --version` in Terminal and accept the install prompt. On Windows, download it from https://git-scm.com.
3. **Install Claude Code**:
   - Mac: `curl -fsSL https://claude.ai/install.sh | bash`
   - Windows (PowerShell): `irm https://claude.ai/install.ps1 | iex`
4. **Download this project**:
   ```
   git clone https://github.com/kevinkuzara/website1.2.git
   cd website1.2
   npm install
   ```

## Every time you work on the site

1. Open a terminal and go to the project with `cd website1.2`.
2. Start Claude: `claude`
   - The first time, Claude Code asks whether to trust this folder, use the Astryx MCP server, and install the Astryx plugin. Say **yes** to each.
3. Ask for what you want, for example: *"Build me a homepage for my business using Astryx components."*
4. To see the site, open a **second** terminal in the same folder and run `npm run dev`. Then open the link it prints (usually http://localhost:5173).
5. Save your work to GitHub:
   ```
   git add .
   git commit -m "Describe what changed"
   git push
   ```
   You can also just ask Claude: *"commit and push my changes"*.

## Changing the look

List the available Astryx themes, then switch to one (for example, `matcha`):
```
npx astryx theme list
npm install @astryxdesign/theme-matcha
npx astryx theme add matcha
```
