# Tìm gián điệp

A Vietnamese pass-the-phone spy party game (like Undercover), for families and friends with one phone. The whole game is
`index.html`: plain HTML, CSS and JavaScript, no build step, no libraries. Keep it that small.

## Every session

1. Read the newest `docs/decisions/YYYY-MM-DD.md`, then `docs/roadmap.md` and the ticket.
2. Record the day's decisions in `docs/decisions/YYYY-MM-DD.md` the same day. Never invent one: what is open goes under "Open".
   How things work goes in `docs/wiki/`, steps in `docs/guides/`, what shipped is a line in `docs/CHANGELOG.md`.
3. Check: `npm test` (`npm ci` once before).
4. Commit in small steps on `main` and push, so local equals GitHub.
5. After a change to the page, play one game at phone width, in light and dark.

## Hard rules

- **The repo is public and every push to `main` goes live** at <https://phamhbphuoc.github.io/timGianDiep/> within minutes. Run
  `npm test` before pushing.
- Commit with the GitHub no-reply address (`git config user.email` in this repo), never a private one.
- **Every file, ticket and commit is public**, the history too: no names of
  players, no other projects, no keys or private details.
- One static file that works offline. Google Fonts is the only outside request, and the game must work without it. No tracking,
  no server, no paid API.
- Text in the game is Vietnamese. README is Vietnamese first, English second; change both together.
- Word pairs: four fields, `từ|emoji|từ|emoji`, no word twice in a level.

## Tickets (devdesk)

<!-- devdesk: ticket rule -->
- Before any work, even a quick fix, write the ticket first:
  `devdesk new "Title" --type bug|feature|chore --priority high|medium|low` (next free number,
  in `docs/tickets/backlog/`, with a line in `docs/roadmap.md`). Run `devdesk move N doing`
  when you start and `devdesk move N done` when it is finished, after adding
  `## Outcome (YYYY-MM-DD)` to the ticket.
- devdesk commits only its own change. If the ticket has your uncommitted edits, it moves the
  file without committing, and your next commit takes the move along.
- Without devdesk installed: copy `docs/templates/ticket.md`, `git mv` the ticket between
  `docs/tickets/backlog|doing|done/`, and fix its link in `docs/roadmap.md`.
- The owner watches the board at http://127.0.0.1:8816/ (`devdesk serve`).
