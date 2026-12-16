# website1.2

A React website set up with two design tools for Claude Code:

- **Astryx**: Meta's open-source design system (React components and themes). See https://astryx.atmeta.com
- **Hallmark**: a design skill that stops Claude from making generic, "AI-looking" pages. See https://www.usehallmark.com
- **Hairline**: two skills for animated line drawings that follow the mouse. See https://hairline.lucasmarkes.com/skills
- **21st.dev**: a library of ready-made React components that Claude can search and add. See https://21st.dev

Everything is already configured in this repo. Claude Code picks it up automatically when you open this folder.

## What's in here

| Path | What it is |
| --- | --- |
| `src/` | The website's code (start with `src/App.tsx`) |
| `src/astryx-themes.ts` | The Astryx theme (currently "neutral") |
| `.claude/CLAUDE.md` | Instructions that teach Claude how to use Astryx |
| `.claude/skills/hallmark/` | The Hallmark design skill |
| `.claude/skills/hairline-create/`, `hairline-adopt/` | The Hairline skills (`/hairline-create <idea>`, `/hairline-adopt <file.svg>`) |
| `.claude/settings.json` | Turns on the Astryx and 21st.dev plugins for Claude Code |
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
   - The first time, Claude Code asks whether to trust this folder, use the Astryx MCP server, and install the Astryx and 21st plugins. Say **yes** to each.
   - **21st.dev needs a free account.** Sign up at https://21st.dev, then create an API key at https://21st.dev/settings/api-keys. The 21st plugin asks for it the first time you use it. A free account can pull the code for 2 components a day. Searching is unlimited.
3. Ask for what you want, for example: *"Build me a homepage for my business using Astryx components."*
4. To see the site, open a **second** terminal in the same folder and run `npm run dev`. Then open the link it prints (usually http://localhost:5173).
5. Save your work to GitHub:
   ```
   git add .
   git commit -m "Describe what changed"
   git push
   ```
   You can also just ask Claude: *"commit and push my changes"*.

## Things to try

- *"Build a pricing page."* Hallmark and Astryx handle this.
- `/hairline-create a coffee cup whose steam follows the mouse` makes an animated line drawing.
- *"Find a testimonial carousel on 21st.dev and add it."* Note that 21st.dev components use Tailwind, which this project doesn't have yet. The first time, Claude may need to set up Tailwind, or you can ask it to rebuild the component with Astryx instead.

## Changing the look

All colours and fonts live in one file: `src/theme/vtcTheme.ts`. It's an original Astryx theme built around the "editor's red pen" idea: cool grey paper, deep ink, and one vermilion used only where something is corrected or acted on. Page layout is in `src/site.css`, and all the words on the page are in `src/content.ts`. The moving tiles in the hero are the `Settle` figure from `@lucasmarkes/hairline`.
