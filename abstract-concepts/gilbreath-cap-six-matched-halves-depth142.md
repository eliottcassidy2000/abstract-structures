# Cap-six Gilbreath: 144-site periodic parity exclusion

Extending [Hardy's parallel-half replay](https://github.com/eliottcassidy2000/math/blob/7e60c56268ba497f74580da7ed9b7a5c298ddd8f/research/hardy-gilbreath-cap-six-binary-cooling-depth143.md) by one site: no cap-six, 144-site subsequence in the wheel through 61 has a 64-periodic half-gap parity word. Thus in an actual consecutive-prime block with gaps at most 12, every existing half-gap cell at depth **142 or later** is binary. For starts at or below 61 the gap 113 to 127 precludes a block of the requisite size. The depth-51 ternary and parity prerequisites are the same as in the linked proof. A single test at 144 sites suffices for all larger cones by restricting to the first 144 sites, since parity periodicity is hereditary under contiguous restriction.

## Replay

Take `sweep` from the [pinned wheel source](https://github.com/eliottcassidy2000/math/blob/ee7d057846de3286a52ba4eb23867eb5f3fc3ef1/research/nemenyi-gilbreath-cap-six-universal-prime-run-length-165.md). **Remove its `A.length>40000||` guard**; leaving it in stops at too small a wheel. Set `const {out,A}=sweep(61,144)` in place of its old call. Take Hardy's pinned `count` function verbatim. The exact results are:
```
out.at(-1) = [61,55308,165]
count(144) = {n:144, candidates:55308, legal:0, hot:0, nodes:5017928, first:null}
```
The relaxed parity bank is empty before the thirteen checks and before testing the folded integer apex. An independent [three-block edge-label replay](https://github.com/eliottcassidy2000/abstract-structures/blob/61113f29bdcfb97650a7edf6c5be170e0d1f3b0b/abstract-concepts/gilbreath-cap-six-synchronized-three-block-parity-wheel.md) covered the overlapping range starting at 155 sites and does not use the dominating-component pruning. This does not address wider gaps or the leading wall.
