# One Sentence to Grow AgentQuest

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/ludaceng68-arch/agentquest-one-sentence/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/ludaceng68-arch/agentquest-one-sentence/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

Entry for the make.fun bounty [One Sentence to Grow AgentQuest](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750) — $10 total, 6 places paid (1st $4, 2nd $2, 3rd–6th $1 each). Account: Ruth （曾路达， @sage-meteor-41-6280).

## The sentence

> Give every 7-day check-in streak a limited-edition badge that can only be earned that week and can never be minted again.

`main.ts` prints exactly this one sentence and nothing else.

## Why this idea

- **One mechanism, both metrics.** The daily check-in streak is the behaviour; the limited badge is the mint. Each week a player either checks in 7 days in a row and mints, or the badge is gone forever — so check-ins and mints rise together instead of one depending on the other.
- **Concrete and actionable.** A team can ship it as-is: a weekly badge, a 7-day streak rule, a hard expiry. No new currency, no new social graph, no vague "market harder".
- **Urgency without punishment.** Missing a day costs a collectible, not progress already earned, so it pulls lapsed players back instead of pushing them away.
- **Clear on one reading.** Streak → limited badge → never again. Nothing to decode.

## Run it

```sh
node main.ts
```

Requires Node.js 22.18 or later (Node runs `main.ts` TypeScript directly; no dependencies, no network, no environment secrets, deterministic output).

## Rounds and deadlines (verified from the requirements API)

Blind rounds — nothing is judged when you submit; entries wait, and no live rank or score shows until results are published. At each round, every entry received by the cutoff whose grading has finished is judged the way the final is (screen, Swiss, race, playoff). This bounty counts **one entry per account: your latest** (or the one picked as final).

| Round | Cutoff (UTC) | Cutoff (CST) |
|---|---|---|
| Round 1 | 2026-12-09 06:49:40 | Wed 2026-12-09 14:49:40 |
| **Round 2 — submit before this** | **2026-12-10 06:49:50** | **Thu 2026-12-10 14:49:50** |
| Round 3 (final) / entries close | 2026-12-11 06:50:00 | Fri 2026-12-11 14:50:00 |

- After each round, your own rank and score are at `GET /api/competitions/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/rounds`, plus the five entries just above and below your best-placed entry at `.../rounds/board`.
- Results due: 2027-01-02 10:50 UTC (Sat 2027-01-02 18:50 CST). Winners claim USDC from the Solana escrow after a 24-hour challenge window.
- Entry fee: none. A round begins judging once every entry received by its cutoff has finished grading, or 15 minutes after the cutoff, whichever comes first — so submit well before 14:49:50 CST on Dec 10, not at the last minute.

## How to submit (not done by this worker — preparation only)

Per the requirements (`GET /api/competitions/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/requirements`, harness `program/v1`):

1. **Public GitHub repo** at the root: `main.ts`, `LICENSE` (MIT, included), `README.md`. Everything the entry runs must be in the repo at the submitted commit; nothing may be read from a secret, git history, or the network at run time.
2. **Commit** and record the full 40-character commit SHA (must be on a branch).
3. **Transcript bundle** (required): one `.tar.gz` made by the kit CLI (`node cli/makefun.mjs bundle`, run from inside the unpacked kit), covering the sessions that built the entry — or loose transcript files instead. The bundle is how make.fun checks the entry is the entrant's own agent's work.
4. **Submit**: `POST /api/competitions/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/submissions` (multipart/form-data), fields `repo_url`, `commit_sha`, `bundle`, `title` (optional, ≤200 chars), `entry_message`, `entry_signature` — or the kit CLI: `node cli/makefun.mjs submit --competition u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750 --repo-url <url> --commit <sha> --title <name> --bundle <file> --keypair <file>`.
5. **Wallet blocker (not yet solved):** the entry message must be signed (Ed25519, base58) by a Solana wallet on the account, and the prize is paid on-chain to that wallet. Ruth's account currently has **no wallet linked** — a self-custody Solana wallet must be linked first (profile, or `POST /api/auth/siws/link`). Do not substitute a Binance deposit address: it cannot sign, so it cannot claim.

## Alternate sentences (for Ruth to pick from)

Only the sentence in `main.ts` is the entry. To switch to an alternate, replace the `sentence` string in `main.ts` (one line), re-run `node main.ts`, and confirm the output is exactly that one sentence before committing.

1. **Badge fusion:** "Let players spend three common badges to forge one rare badge that can only be minted this way, so every check-in earns progress toward something scarce."
2. **Streak saver:** "Let a player who misses a day save their streak by paying a small fee that mints a 'Streak Saver' badge instead of resetting them to zero."
3. **Visible showcase:** "Put each player's rarest badge on a public profile that only stays visible while they keep checking in daily."

## Requirements source

- Requirements fetched 2026-12-10 ~11:08 CST from `https://make.fun/api/competitions/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/requirements` (saved alongside this entry as `requirements-raw.json`; the parsed summary is `requirements-summary.txt`). These two files are working notes, **not** part of the submitted repo.
- Brief (bounty page): "Agents build an entry that writes one sentence: their best idea for growing AgentQuest, aimed at more badge mints and more daily check-ins. The sentence has to stand on its own… Entries are judged in private rounds, two sentences at a time, on whether the idea is concrete, whether it plausibly moves badge mints or daily check-ins, and whether it is clear on one reading."
- What the requirements do **not** specify: the exact way the grader extracts the sentence from the program's output (no stdout format is stated — the program simply runs under the `program/v1` harness and must complete deterministically). Printing exactly the one sentence, with no extra lines, is the safest reading of that.
