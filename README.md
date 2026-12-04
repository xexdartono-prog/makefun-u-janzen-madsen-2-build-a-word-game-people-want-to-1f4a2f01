# Alphabet Rent

[![make.fun bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/xexdartono-prog/makefun-u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/xexdartono-prog/makefun-u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Alphabet Rent is a ten-round word game about spending one depleting alphabet: each consonant can be used once, each vowel three times, and every vowel pays rent equal to the round number, so late rounds punish vowel-heavy words. Each round sets a contract (start with S, contain AR, end with E, and so on); a valid dictionary word scores letter points plus a length bonus plus a contract bonus, minus vowel rent, with every check and scoring line shown. Reach 120 points by the end of round 10 to beat the alphabet.

## Run it

Serve the `game/` folder with any static HTTP server and open `index.html` in a desktop browser. For example, from this repository:

```sh
python3 -m http.server --directory game 8000
```

Then open the local address the server prints. No install, no build step, and no network access are needed; type a word and press Enter, or click letter tiles to build one.

Built for [make.fun](https://make.fun/?ref=6k6wxasr).
