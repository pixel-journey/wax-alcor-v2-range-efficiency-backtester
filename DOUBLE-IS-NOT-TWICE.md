# Doubling the time does not double the truncated tokens

Principal `10000`. Fee `30` bps. Window `400` seconds.

| Seconds in range | Exact product | Tokens |
| --- | --- | --- |
| 13 | `390 / 400` | `0` |
| 14 | `420 / 400` | `1` |
| 100 | `7.5` | `7` |
| 200 | `15` | `15` |

`2 * 7` is `14`. The doubled window pays `15`. Scaling the truncated number is not the same as running the product again.

The first token appears at second `14`, not at second `1`. Thirteen seconds in range is still `0` tokens. Being in range is not the same as a non-zero fee.

`100 / 400` is `2500` bps of the window. That share is not the token result. This file does not read a pool.
