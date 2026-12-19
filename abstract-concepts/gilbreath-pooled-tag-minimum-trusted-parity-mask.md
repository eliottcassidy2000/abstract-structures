# One trusted parity position is enough for a ternary faulty span tag

Keep the [width-seven pooled fault model](https://github.com/eliottcassidy2000/abstract-structures/blob/b2bbcb4305e60bea5049cc9c4235b6e8092d8201/abstract-concepts/gilbreath-pooled-span-alphabet-compulsory-optional.md): one error total over signs, a compulsory span tag, and up to two fresh second bits; parity stays trusted. The fresh bank is selected from the reported signs and trusted parity, before any fresh answer. The **tag encoder** may use some of that already-trusted parity when encoding the span. This is a different fault model from [parity-conditioned tags under independent errors](https://github.com/eliottcassidy2000/math/blob/1da38d4862ff063ef976afe9eed8763ad672fef0/research/gilbreath-width-seven-parity-conditioned-tag-optimal.md).

* **Raw half-span:** any **one** of the seven parity positions lets a ternary tag plus two second bits attain recovery. Zero positions needs four symbols on the wheel, so one position is minimal.
* **Compressed span:** no single parity position permits a ternary tag. Exactly the six zero-based pairs `{0,2},{0,3},{0,4},{0,5},{1,5},{5,6}` work. No single Boolean function of the top parity *weight* suffices for compressed span; for raw half-span the one-bit indicator “weight exactly three” does.
* **Two tag symbols cannot suffice even with the whole parity word and fresh feedback**, on actual consecutive primes, if the total fresh budget remains three and all fresh answers are binary.

Two explicit ternary maps (each string gives the tag at raw half-spans 13 through 28; default 0 elsewhere):
```
first gap even: 0000021111100200
first gap odd:  0000011100202011

parity weight not 3: 1000021111100201
parity weight is 3:  0000000020100020
```

## Actual binary impossibility

The words `2154323`, `4354323`, and `6354323) in [Gauss's hard sign fiber](https://github.com/eliottcassidy2000/math/blob/9e62da308fd20ec90028e963215b6c1a85e35c86/research/gilbreath-width-seven-pooled-lie-adaptive-no-cell-reread.md) have starts 44,617; 1,155,929; and 83,726,011. They share parity `0110101` and can report the same sign string `020002201111011201102`. The first two have one lie left, with first-hit labels 2 and never; the third has none left and label 1. All three intervals were checked by trial division.

Any depth-three binary decision tree can be padded to depth three. A candidate with one lie left has four distinct response strings: truthful, or first lie at one of the three depths, followed by truthful answers on that branch. The already-spent candidate has at least one string. The three labels are distinct, so the response sets must be disjoint. They would need (4+4+1=9) leaves but there are only 8. This applies to any binary tag selection or probe decision, whether or not a tag must be read. It does not need a fixed-bank assumption.

## Exact finite upper bound and parity-mask audit

Use the same OR-of-AND bank replay as in the linked compulsory/optional audit. A received fiber retains each word's residual lie count (e). For each pair of bit cells, subtract their observed distance from (1+e_1+e_2) for every unlike-label pair. Reject if the remaining demand exceeds one. A remaining demand one requires the encoder to give different tag values; a demand zero requires nothing. Group these fiber constraints by the selected parity positions, and give each group its own restricted-growth ternary coloring. If using raw half-span use the sum of all half-gaps; if using compressed span subtract the top parity weight from that sum and divide by two. In either case parity is still fully trusted by the *decoder*.

This search regenerates the admissible 10,146 words and allows every one-position ternary sign substitution. It includes all 109 compulsory mixed fibers in which some tag constraint is unavoidable. Using full parity splits those constraints among 40 parity words, of which 39 admit a binary tag and only `0110101` needs ternary. Group instead by any single raw parity position: both groups color with three colors. For compressed span test all 7 single positions (all fail) and all 21 pairs (the six listed pass). The two explicit raw tables can also be verified directly, using the residual-demand test without a coloring search.

The three-report worst-case is unconditional on actual primes; the zero-position and parity-position minimality claims concern the admissible wheel. None is a bound on the prime-2 wall.
