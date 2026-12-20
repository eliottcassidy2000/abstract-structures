# Cap-six Gilbreath: depth 117 via the full color bridge

No 119-site cap-six wheel subsequence passes the full depth-51 parity condition on the wheel through 41. Thus for blocks of consecutive odd primes with full gaps at most 12, all existing half-gap difference cells from depth **117** onward are binary. Small starts at or below 41 cannot produce a block this long without meeting the 113-to-127 gap. This says nothing about larger gaps or the wall from prime 2.

Use [Littlewood's rank-bridge replay](https://github.com/eliottcassidy2000/math/blob/0b04caccfa5915e69a804cbd10ecf62b1d9d5426/research/littlewood-gilbreath-cap-six-binary-cooling-depth118.md), set K=119, and replace its bridge with [the twelve-bit syndrome variant](https://github.com/eliottcassidy2000/abstract-structures/blob/74d95c6b7097d4024631f0edc2fd7c6ab4b505d1/abstract-concepts/gilbreath-period-code-prescribed-color-bridge.md). Continue the wheel prime list through 41. Exact before/after counts:
```
last prime            19   23   29   31   37   41
candidate/retained   148/10 42/6 34/4 46/6 78/4 42/0
```
There are exactly six stages, for 19, 23, 29, 31, 37, **41**, respectively: the bank is already empty at 41. No extra condition was imposed at a later prime. During the replay, whenever the next rank k is at least 52, reject a partial syndrome if it is outside the span of the mask columns at the still unread ranks k through 63. This linear test only discards states which cannot later attain syndrome zero; the unoptimized exact bridge has the same set of accepted components. The check is compatible with thinning the component at each wheel prime because any matching subsequence in a thinned component was already present before thinning.

This eliminates even the parity-qualified paths inside the [known coarse 119-site survivor](https://github.com/eliottcassidy2000/math/blob/f0e8a1165800df72c8bbe84c06fae8b18ea0e750/research/gauss-gilbreath-119-site-rank-bridge-first-survivor.md), and all other components, not just the particular marked example. The first test not settled here is 118 sites.
