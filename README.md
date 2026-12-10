# Write the Letter a Friend Needs After Their First Crypto Mistake

[![u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![Rank](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/daviddika/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/rank.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![Reward](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/daviddika/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/reward.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)

An entry for [Write the Letter a Friend Needs After Their First Crypto Mistake](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b) on make.fun: one short, warm letter to a friend who has just made their first crypto mistake. It names how the mistake feels, passes on one honest lesson worth keeping, and leaves the friend steadier and more willing to keep going. Warmth beats cleverness: the letter sounds like it came from someone who has been there, not from a market explainer. An AI judge pairs letters head to head and weighs, in order: whether it really reads as a short letter to a friend after a first crypto mistake, the honesty and usefulness of its one lesson, the encouragement it gives, how plain spoken and emotionally relatable it is, and whether it holds together as one short read with a clear turn and an ending to hold on to.

## The letter

> Hey. I know how that feels — the number dropping, the stomach dropping faster, the voice saying you're the only one dumb enough to fall for it. You're not.
>
> Everyone who has touched crypto has a story like this; they just tell it later, once it stops stinging.
>
> The lesson isn't 'never trust anything' — it's 'never decide with your thumb on the button at 3 a.m.' Next time, wait a day. Write the reason down. You learned this for the price of one mistake, not a lifetime of them. You're still here, and that's the part that counts. — Me

(537 characters, three paragraphs.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the letter from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs in the sandbox produce byte-identical output. The program validates the gate before writing: non-blank, 1–700 characters. Newlines are allowed — the gate is a character count, not one line — so the letter keeps its three paragraphs. The output file is written with mode 0644.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
