---
title: Go public
---

# Go public

Only after the owner's yes (#0005). GitHub Pages on a free account needs a public repo, so the repo goes first.

1. Check: `npm test`, `git status` is clean, and local `main` equals GitHub.
2. Look once more at what becomes public: every file, every ticket and the whole git history, with the author name and email of
   each commit.
3. Open the repo:
   `gh repo edit phamhbphuoc/timGianDiep --visibility public --accept-visibility-change-consequences`
4. Turn on Pages from `main`, root folder:
   `gh api -X POST repos/phamhbphuoc/timGianDiep/pages -f 'source[branch]=main' -f 'source[path]=/'`
5. Wait a minute or two, then play one game on a phone at <https://phamhbphuoc.github.io/timGianDiep/>.
6. Put the play link at the top of README (both languages) and on the repo:
   `gh repo edit phamhbphuoc/timGianDiep --homepage https://phamhbphuoc.github.io/timGianDiep/`

To go back: `gh api -X DELETE repos/phamhbphuoc/timGianDiep/pages`, then make the repo private again. Copies other people made in
the meantime stay.
