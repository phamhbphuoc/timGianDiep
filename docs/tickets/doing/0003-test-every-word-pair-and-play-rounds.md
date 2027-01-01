---
title: Test every word pair and play rounds headless
type: feature
priority: high
created: 2027-01-01
---

# #0003 Test every word pair and play rounds headless

## Problem

A mistake in one word pair (a missing field, a word used twice) would only show up in the middle of a game.

## Done when

`npm test` checks all pairs and plays games in every level to both endings.

## Outcome (2027-01-01)

11 tests in `test/game.test.js`, all passing. Checked that they fail when a pair loses a field and when a word is used twice.
