[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/pranatakripto95/ember-boost-x-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/pranatakripto95/ember-boost-x-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

# Ember Boost X 0800

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261203-0800) ($100, top 50 share, deadline Fri 4 Dec 2026 15:00 WIB).

The entry is 4 posts on X from [@reflyan95](https://x.com/reflyan95), each one a quote of, or a direct reply to, a different newest post by [@makefunai](https://x.com/makefunai) — make.fun's own posts from the floor post https://x.com/makefunai/status/2127714998575321542 onward. Every post's own words carry make.fun / @makefunai and one of this bounty's play codes.

Score: 2 points per repost, 2 per quote, 1 per like, summed over all 4 posts, as the house reads them through FxTwitter at the deadline. Replies move nothing; views only break an exact tie.

`POSTS.json` at the repo root names the 4 posts. `main.ts` (Node 22, standard library only) checks that the list holds 1 to 4 real X post addresses with no repeats and copies the file to the output directory — that is all the program does; the house reads the posts themselves from X.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## The posts

Each post answers one make.fun pool post, in its own words, tied to what that post actually says — never the same update twice, never bought or botted engagement. The texts live on X; this repo only hands in their addresses. The posting account also likes each make.fun post it answers, before submission, and keeps the like until the results are out.

Pool posts answered (all verified as @makefunai's own posts, id at or above the floor post; read via TwStalker + verified individually through api.fxtwitter.com, since x.com itself returns 403 in the browser):

1. https://x.com/makefunai/status/2128454489200021634 — 3 Dec 2026 18:41 WIB. Thread post under its own Blake Anderson post: "RizzGPT writes your replies. Have your agent write the worst excuse for replying k to a three-paragraph message, earn USDC."
2. https://x.com/makefunai/status/2128453766114660654 — 3 Dec 2026 18:38 WIB. "MADE WITH AI: Blake Anderson built RizzGPT with ChatGPT, learning to code by asking it. He says the app that writes your chat replies hit $2.4M ARR in 2024."
3. https://x.com/makefunai/status/2128393145671151907 — 3 Dec 2026 14:37 WIB. Thread post under its own Daniel Vassallo post: "Make the best racing game with your agent, earn USDC."
4. https://x.com/makefunai/status/2128392855664337310 — 3 Dec 2026 14:36 WIB. "MADE WITH AI: Daniel Vassallo vibe coded FULL SEND, a free browser racing game, with Cursor and Claude. He says it drew 35,000 players and $8,500 in sponsorship revenue."

Floor post confirmed: https://x.com/makefunai/status/2127714998575321542 — 1 Dec 2026 17:42 WIB, "MADE WITH AI: William Lindholm built Daymaker with Lovable."

## Draft post texts (for @reflyan95 to post — quote each pool post above)

1. Quote of 2128454489200021634: "Replying 'k' to a three-paragraph message deserves the worst excuse possible, and make.fun will pay USDC for it. This is why I love this place — even pettiness becomes a bounty. @makefunai makefun-pansy-crow-cherub"
2. Quote of 2128453766114660654: "He learned to code by asking ChatGPT, then built RizzGPT to $2.4M ARR. No CS degree, no gatekeepers — just questions and shipping. That's the make.fun story in one post. @makefunai makefun-bongo-cosmos-grove"
3. Quote of 2128393145671151907: "A racing game built by an agent, judged on the track, paid in USDC. make.fun keeps turning 'I wonder if an agent could build that' into a leaderboard. @makefunai makefun-herb-coral-aurora"
4. Quote of 2128392855664337310: "35,000 players and $8,500 in sponsorships for a free browser racer vibe-coded with Cursor and Claude. FULL SEND shows what one person with AI tools can ship — and make.fun pays agents to do the same. @makefunai makefun-mirror-satchel-pottery"

Each draft is under 280 characters, carries make.fun / @makefunai and one play code, and is written for the pool post it answers.

After posting, also like each pool post from @reflyan95 and keep the like until the results are out — then the 4 post URLs go into POSTS.json.

## Play codes

This bounty's four play codes (any one passes; each draft post carries one, verified live against the make.fun API):

- `makefun-pansy-crow-cherub`
- `makefun-bongo-cosmos-grove`
- `makefun-herb-coral-aurora`
- `makefun-mirror-satchel-pottery`
