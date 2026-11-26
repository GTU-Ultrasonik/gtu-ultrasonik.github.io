# Ultrasonik project website

Public GitHub Pages site for the CSE396 Ultrasonik project. The engineering repository remains private and is the source of truth.

## Deployment
GitHub Pages: Deploy from a branch, main, / (root). Site: https://gtu-ultrasonik.github.io/

No build, backend or dependency installation is required. Preview locally with `python -m http.server 8000` and open http://localhost:8000/.

## Progress snapshots
The dashboard reads `data/progress.json`. Until the team approves publication, leave `published` false. After approval, publish only aggregate counts for M1–M5, with integer `completed` and `total` per module, a UTC ISO date in `updated_at`, and `published: true`. Completed means issues closed as completed; exclude duplicates/canceled issues from the denominator. The website computes percentages from counts. Never publish issue bodies, internal links, raw logs, credentials, student identifiers or individual statistics without explicit approval. The initial site contains no private issue counts or individual contribution data.

Automatic private-to-public synchronization is not configured. Use a reviewed snapshot first; any future automation must use narrowly scoped credentials stored only in the private repository's secrets and publish only allowlisted aggregate fields.

The site describes planned architecture and milestones, not confirmed engineering performance. Add reviewed evidence only.
