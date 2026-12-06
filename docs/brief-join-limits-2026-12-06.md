# For the arcade's website session: drop-in join limits (asked for 2026-12-06)

Asked in Goblin Dev #development by `it2` and `.bond567`: players get "Too many tries. Wait a minute and try again."
when joining Goblin Fields' Official 1, even after waiting 10 minutes. Two people playing from the same house share
one address, and with today's releases and reloads they reached the per-room cap. They asked to remove the cap and
"just put a timer between joins".

## What causes it (arcade `main`, `server/party/`)

- `rooms.mjs`, `openJoinsPerAddress: 10`: joins per address over one drop-in room's life (up to 8 hours). This one
  doesn't clear with time, which is what `it2` hit.
- `limits.mjs`, `opensPerAddress: 8` per 10 min, `opensPerAddressHour: 20`, `opensPer56: 16`: these clear with time.
- Rejoining your own seat (a reload) isn't counted; Leave and then Join is.

## The change asked for

1. Drop `openJoinsPerAddress` (or raise it to something like 100), so a room never shuts an address out for its whole life.
2. Instead, a short wait between joins per address on drop-in servers, e.g. 30 s (`rate_limited` with `retryAfter`).
3. Keep the hourly cap per address (perhaps raised to 40) and the /56 cap as the safety net against join floods.

It's the website session's code and its call: the caps exist to stop one address flooding a server. Pushing it
needs Peter's OK, then `docker compose restart party` on the Hetzner server (ends running parties). Until then, a
party restart alone clears every count, because every drop-in room starts fresh.

No change is needed in Goblin Fields: the game already shows the server's message.
