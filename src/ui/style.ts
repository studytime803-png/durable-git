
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

div#cgit table#header td.form {
  text-align: right;
  vertical-align: bottom;
  padding-right: 1em;
  padding-bottom: 2px;
}

div#cgit table#header td.sub {
  color: var(--muted);
  border-top: 1px solid var(--ash);
  padding: 10px;
}

/* Navigation */

div#cgit table.tabs {
  width: 100%;
  margin-top: 25px;
  margin-bottom: 0;
  border-bottom: 1px solid var(--ash);
}

div#cgit table.tabs td {
  padding: 0 8px;
  vertical-align: bottom;
}

div#cgit table.tabs td a {
  display: inline-block;
  padding: 10px 14px;
  color: var(--muted);
  font-size: 14px;
  border-bottom: 2px solid transparent;
}

div#cgit table.tabs td a:hover {
  color: var(--cream);
}

div#cgit table.tabs td a.active {
  color: var(--olive);
  background: transparent;
  border-bottom: 2px solid var(--olive);
}

div#cgit table.tabs a[href]:hover {
  text-decoration: none;
}

div#cgit table.tabs td.form {
  text-align: right;
}

div#cgit table.tabs td.form form {
  padding-bottom: 5px;
  white-space: nowrap;
}

/* Breadcrumb / path */

div#cgit div.path {
  margin: 15px 0 0;
  padding: 12px 16px;
  color: var(--muted);
  background: var(--basalt);
  border: 1px solid var(--ash);
  border-radius: 8px 8px 0 0;
}

div#cgit div.path a {
  color: var(--olive);
}

/* Main content */

div#cgit div.content {
  margin: 0;
  padding: 24px;
  background: var(--basalt);
  border: 1px solid var(--ash);
  border-radius: 8px;
  overflow-x: auto;
}

div#cgit div.path + div.content {
  border-radius: 0 0 8px 8px;
  border-top: 0;
}

/* Repository and file lists */

div#cgit table.list {
  width: 100%;
  border: none;
  border-collapse: collapse;
}

div#cgit table.list tr {
  background: transparent;
  border-bottom: 1px solid var(--ash);
}

div#cgit table.list tr.logheader {
  background: var(--stone);
}

div#cgit table.list tr:hover {
  background: rgba(161, 167, 122, 0.07);
}

div#cgit table.list tr.nohover,
div#cgit table.list tr.nohover:hover {
  background: transparent;
}

div#cgit table.list th {
  font-weight: 600;
  color: var(--muted);
  border-top: none;
  border-bottom: 1px solid var(--ash);
  padding: 12px 10px;
  text-align: left;
}

div#cgit table.list td {
  border: none;
  padding: 10px;
  color: var(--cream);
}

div#cgit table.list td.commitgraph,
div#cgit table.list td.logsubject,
div#cgit table.list td.logmsg {
  font-family: "SFMono-Regular", Consolas, monospace;
}

div#cgit table.list td.logsubject {
  font-weight: 600;
}

div#cgit table.list td.logmsg {
  white-space: pre-wrap;
}

div#cgit table.list td a {
  color: var(--cream);
}

div#cgit table.list td a.ls-dir {
  font-weight: 600;
  color: var(--olive);
}

div#cgit table.list td a:hover {
  color: var(--teal);
}

div#cgit td.ls-size,
div#cgit td.ls-mode {
  font-family: monospace;
  color: var(--muted);
}

div#cgit td.ls-size {
  text-align: right;
  width: 10em;
}

/* Code viewer */

div#cgit table.blob {
  margin-top: 12px;
  width: 100%;
  border-top: 1px solid var(--ash);
  background: var(--obsidian);
}

div#cgit table.blob td.linenumbers {
  margin: 0;
  padding: 0 12px;
  vertical-align: top;
  text-align: right;
  border-right: 1px solid var(--ash);
  color: var(--muted);
  user-select: none;
}

div#cgit table.blob pre {
  padding: 0;
  margin: 0;
}

div#cgit table.blob td.linenumbers a {
  color: var(--muted);
  font-family: monospace;
}

div#cgit table.blob td.lines {
  margin: 0;
  padding: 0 12px;
  vertical-align: top;
}

div#cgit table.blob td.lines pre,
div#cgit td.lines code {
  font-family: "SFMono-Regular", Consolas, monospace;
  color: var(--cream);
  line-height: 1.7;
}

/* Footer */

div#cgit div.footer {
  margin-top: 30px;
  text-align: center;
  font-size: 12px;
  color: var(--muted);
}

div#cgit div.footer a {
  color: var(--muted);
}

/* Commit information */

div#cgit table.commit-info {
  border-collapse: collapse;
  margin-top: 20px;
}

div#cgit table.commit-info th {
  text-align: left;
  font-weight: normal;
  color: var(--muted);
  padding: 5px 16px 5px 5px;
  vertical-align: top;
}

div#cgit table.commit-info td {
  font-weight: normal;
  padding: 5px;
  color: var(--cream);
}

div#cgit div.commit-subject {
  font-weight: 700;
  font-size: 18px;
  margin: 24px 0 10px;
  color: var(--cream);
}

div#cgit div.commit-msg {
  white-space: pre-wrap;
  font-family: monospace;
  color: var(--muted);
}

/* Diff statistics */

div#cgit div.diffstat-header {
  font-weight: 600;
  padding-top: 24px;
}

div#cgit table.diffstat {
  border-collapse: collapse;
  border: 1px solid var(--ash);
  background: var(--stone);
  border-radius: 8px;
}

div#cgit table.diffstat th {
  font-weight: normal;
  text-align: left;
  color: var(--muted);
  padding: 8px;
}

div#cgit table.diffstat td {
  padding: 6px;
  border: none;
}

div#cgit table.diffstat td span.modechange {
  color: var(--gold);
}

div#cgit table.diffstat td.add a {
  color: var(--teal);
}

div#cgit table.diffstat td.del a {
  color: var(--coral);
}

div#cgit table.diffstat td.graph {
  width: 500px;
  vertical-align: middle;
}

div#cgit table.diffstat td.graph table {
  border: none;
}

div#cgit table.diffstat td.graph td {
  padding: 0;
  border: 0;
  height: 7pt;
}

div#cgit table.diffstat td.graph td.add {
  background: var(--teal);
}

div#cgit table.diffstat td.graph td.rem {
  background: var(--coral);
}

div#cgit div.diffstat-summary {
  color: var(--muted);
  padding-top: 10px;
}

/* Diff viewer */

div#cgit table.diff {
  width: 100%;
  background: var(--obsidian);
}

div#cgit table.diff td {
  font-family: monospace;
  white-space: pre-wrap;
}

div#cgit table.diff td div.head {
  font-weight: bold;
  margin-top: 1em;
  color: var(--cream);
}

div#cgit table.diff td div.hunk {
  color: var(--lilac);
}

div#cgit table.diff td div.add {
  color: var(--teal);
}

div#cgit table.diff td div.del {
  color: var(--coral);
}

div#cgit .sha1 {
  font-family: monospace;
  font-size: 90%;
  color: var(--muted);
}

div#cgit .left {
  text-align: left;
}

div#cgit .right {
  text-align: right;
}

/* Branches and tags */

div#cgit a.branch-deco,
div#cgit a.tag-deco,
div#cgit a.deco {
  display: inline-block;
  margin: 0 5px;
  padding: 2px 8px;
  border-radius: 5px;
  font-size: 12px;
}

div#cgit a.branch-deco {
  color: var(--teal);
  background: rgba(114, 166, 154, 0.12);
  border: 1px solid rgba(114, 166, 154, 0.3);
}

div#cgit a.tag-deco {
  color: var(--gold);
  background: rgba(197, 180, 119, 0.12);
  border: 1px solid rgba(197, 180, 119, 0.3);
}

div#cgit a.deco {
  color: var(--clay);
  background: rgba(183, 141, 120, 0.12);
  border: 1px solid rgba(183, 141, 120, 0.3);
}

/* Commit age */

div#cgit span.age-mins,
div#cgit span.age-hours {
  font-size: 90%;
  color: var(--teal);
}

div#cgit span.age-days {
  font-size: 90%;
  color: var(--olive);
}

div#cgit span.age-weeks {
  font-size: 90%;
  color: var(--muted);
}

div#cgit span.age-months {
  font-size: 90%;
  color: var(--clay);
}

div#cgit span.age-years {
  font-size: 90%;
  color: var(--muted);
}

/* Errors */

div#cgit div.error {
  color: var(--coral);
  font-weight: bold;
  margin: 1em;
  padding: 12px;
  background: rgba(201, 130, 121, 0.1);
  border: 1px solid rgba(201, 130, 121, 0.3);
  border-radius: 6px;
}

/* Clone URLs */

div#cgit table.repolist-clone td {
  padding-right: 1em;
}

div#cgit .clone-url {
  font-family: monospace;
  color: var(--teal);
}

/* Syntax highlighting */

div#cgit span.hl-c {
  color: var(--muted);
  font-style: italic;
}

div#cgit span.hl-s {
  color: var(--clay);
}

div#cgit span.hl-k {
  color: var(--lilac);
}

div#cgit span.hl-n {
  color: var(--teal);
}

/* Blame */

div#cgit table.blame td.sha1 {
  white-space: nowrap;
  vertical-align: top;
  padding-right: 1em;
}

div#cgit table.blame td.lines {
  vertical-align: top;
}

div#cgit table.blame tr:hover {
  background: rgba(161, 167, 122, 0.07);
}

div#cgit table.blame pre {
  margin: 0;
  padding: 0;
}

/* Markdown */

div#cgit div.md h1,
div#cgit div.md h2 {
  border-bottom: 1px solid var(--ash);
  padding-bottom: 0.4em;
  color: var(--cream);
}

div#cgit div.md h3,
div#cgit div.md h4 {
  color: var(--cream);
}

div#cgit div.md pre.md-code {
  background: var(--obsidian);
  border: 1px solid var(--ash);
  border-radius: 8px;
  padding: 16px;
  overflow-x: auto;
}

div#cgit div.md code {
  background: var(--stone);
  color: var(--olive);
  padding: 2px 5px;
  border-radius: 4px;
}

div#cgit div.md blockquote {
  border-left: 3px solid var(--olive);
  margin-left: 0;
  padding-left: 1em;
  color: var(--muted);
}

div#cgit div.md img {
  max-width: 100%;
  border-radius: 8px;
}

div#cgit div.md table {
  border-collapse: collapse;
  margin: 12px 0;
}

div#cgit div.md table th,
div#cgit div.md table td {
  border: 1px solid var(--ash);
  padding: 8px 12px;
}

div#cgit div.md table th {
  background: var(--stone);
  color: var(--cream);
}

div#cgit div.md li.task {
  list-style: none;
  margin-left: -1.2em;
}

div#cgit div.md li.task input {
  margin-right: 0.4em;
  accent-color: var(--olive);
}

/* Statistics */

div#cgit table.stats th {
  text-align: left;
  padding: 10px;
  border-bottom: 1px solid var(--ash);
  color: var(--muted);
}

div#cgit table.stats td {
  text-align: right;
  padding: 10px;
  color: var(--cream);
}

div#cgit table.stats td.name {
  text-align: left;
}

div#cgit table.list td.snapshots a {
  margin-right: 0.5em;
}

/* Forms */

div#cgit form select,
div#cgit form input {
  font-family: inherit;
  font-size: 13px;
  color: var(--cream);
  background: var(--stone);
  border: 1px solid var(--ash);
  border-radius: 6px;
  padding: 7px 10px;
}

div#cgit form input:focus,
div#cgit form select:focus {
  outline: none;
  border-color: var(--olive);
}

div#cgit form input[type="submit"],
div#cgit button {
  cursor: pointer;
}

/* Selection and scrollbar */

div#cgit ::selection {
  color: var(--obsidian);
  background: var(--olive);
}

div#cgit ::-webkit-scrollbar {
  width: 9px;
  height: 9px;
}

div#cgit ::-webkit-scrollbar-track {
  background: var(--obsidian);
}

div#cgit ::-webkit-scrollbar-thumb {
  background: var(--ash);
  border-radius: 10px;
}

div#cgit ::-webkit-scrollbar-thumb:hover {
  background: var(--muted);
}

/* Responsive */

@media (max-width: 700px) {
  div#cgit {
    padding: 10px;
  }

  div#cgit table#header td.main {
    font-size: 150%;
    white-space: normal;
    padding-left: 4px;
  }

  div#cgit table#header td.sub {
    padding-left: 4px;
  }

  div#cgit table.tabs,
  div#cgit table.tabs tr,
  div#cgit table.tabs td {
    display: block;
  }

  div#cgit table.tabs {
    margin-top: 1em;
  }

  div#cgit table.tabs td {
    padding: 0 4px;
  }

  div#cgit table.tabs td a {
    display: inline-block;
    padding: 8px;
  }

  div#cgit table.tabs td.form {
    text-align: left;
    padding: 5px 8px;
  }

  div#cgit div.path {
    padding: 10px;
  }

  div#cgit div.content {
    padding: 12px;
  }

  div#cgit table.list,
  div#cgit table.blob,
  div#cgit table.blame,
  div#cgit table.commit-info,
  div#cgit table.stats {
    display: block;
    overflow-x: auto;
  }

  div#cgit div.commit-msg {
    overflow-x: auto;
  }

  div#cgit td.ls-mode,
  div#cgit td.ls-size {
    width: auto;
  }

  div#cgit form input[type="text"] {
    width: 8em;
  }
}
`;
