---
title: Go public: open the repo and turn on GitHub Pages
type: feature
priority: medium
created: 2027-01-01
---

# #0005 Go public: open the repo and turn on GitHub Pages

## Problem

People can only play by downloading the file.

## Done when

Anyone can open the play link on a phone, and the repo is public.

## Notes

The owner said yes on 2027-01-01. Steps: [go-public](../../guides/go-public.md).

## Outcome (2027-01-01)

- Commits rewritten to the GitHub no-reply address and force-pushed; the files did not change.
- Repo public, Pages on from `main`, root folder. <https://phamhbphuoc.github.io/timGianDiep/> answers 200 and is identical to
  `index.html`. A whole game was played on the live page in headless Chrome at phone width, in light and dark.
- Play link added to README and the repo page.
- Did not work fully: GitHub still serves the commits from before the rewrite by their id. A push cannot remove them; GitHub
  Support can, or deleting and creating the repo again.
- Small: no tab icon, so `favicon.ico` gives a 404.
