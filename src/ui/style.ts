
/** OBSIDIAN — Dark mineral, organic, minimal Git interface. */
export const CSS = `
/* Full-page Obsidian background */
html,
body {
  margin: 0 !important;
  padding: 0 !important;
  width: 100%;
  min-height: 100%;
  background: #181917 !important;
  color: #E6E5DC;
}

body {
  min-height: 100vh;
}

div#cgit {
  width: 100% !important;
  max-width: none !important;
  min-height: 100vh;
  margin: 0 !important;
  box-sizing: border-box;
  background: #181917 !important;

  --obsidian: #181917;
  --basalt: #22231F;
  --stone: #30312B;
  --ash: #41433A;
  --olive: #A1A77A;
  --teal: #72A69A;
  --clay: #B78D78;
  --lilac: #A99BB7;
  --cream: #E6E5DC;
  --muted: #A6A69A;
  --gold: #C5B477;
  --coral: #C98279;

  padding: 20px;
  margin: 0;
  min-height: 100vh;
  box-sizing: border-box;
  font-family: Inter, -apple-system, BlinkMacSystemFont,
    "Segoe UI", sans-serif;
  font-size: 14px;
  line-height: 1.6;
  color: var(--cream);
  background: var(--obsidian);
}

div#cgit *,
div#cgit *::before,
div#cgit *::after {
  box-sizing: border-box;
}

div#cgit a {
  color: var(--olive);
  text-decoration: none;
  transition: color 0.15s ease;
}

div#cgit a:hover {
  color: var(--cream);
  text-decoration: none;
}

div#cgit table {
  border-collapse: collapse;
}

/* Header */

div#cgit table#header {
  width: 100%;
  margin-bottom: 20px;
}

div#cgit table#header td.logo {
  width: 60px;
  vertical-align: top;
}

div#cgit table#header td.main {
  font-size: 220%;
  font-weight: 700;
  letter-spacing: -1px;
  padding-left: 10px;
  white-space: nowrap;
}

div#cgit table#header td.main a {
  color: var(--cream);
}
