# Two adjacent marks can collapse a deep Collatz collar to 480

The [marked-seam discussion](https://github.com/eliottcassidy2000/math/blob/f964622aa3cf8b0d54c74ceac376a8952aa1b783/research/collatz-signed-internal-halving-seam-sharp-ternary-collar.md) motivates asking whether two coupled seam changes can escape a single-seam exclusion. They can. We label a seam by the step **after which** the cumulative halving count is taken, to remove an indexing ambiguity.

For the accelerated odd map on the signed rail, put A_0=0, A_r=H. Its affine numerator is
     
    3^r x = 2^H y − sigma sum_{l=0}^{r−1} 3^(r−1−l) 2^A_l.
     
Thus varying only A_i changes x by an absolute amount |2^A_i'−2^A_i|/3^(i+1), not by division by 3^i. In this indexing the single-mark congruence is mod 2·3^i. Equivalently one can label the same mark by the step before which it sits, i+1. The earlier note's displayed sum is correct, but its displayed consequence uses the other index.

## Adjacent seams: a certified finite minimization

Let A_i,A_(i+1) be the only two changes. Normalize the smaller first exponent to a≥i, and use positive integers d,b,e. The first exponent pair is a,a+d. The second is either (a+b,a+b+e) (same direction) or (a+b+e,a+b) (opposite direction); write sign s=+1 or −1 respectively. Strict increase of cumulative counts gives b≥1, and b+e>d in the first case, b>d in the second. Define

    Z = 3(2^d−1) + s·2^b(2^e−1).
     
A common odd target with actual odd trajectories is possible exactly when 3^(i+2) divides Z. Necessity follows from the affine difference. For sufficiency, choose the target's odd CRT class modulo 3^r that makes the first start integral; the second is then integral too. Recursing backwards shows every intermediate is integral: reducing the affine numerator modulo 3 identifies an integral last predecessor, and one strips the step and repeats. Oddness follows at each inversion since a positive exponent makes the numerator odd. Taking the target large forces positivity, and choosing its next ternary digit avoids both forbidden start residues divisible by 3. This applies to both signed rails. With fixed marks the actual absolute start gap is 2^a|Z|/3^(i+2).

Reducing Z modulo three forces e even. If s=−1, the second term in magnitude exceeds twice the first: b≥d+1 and 2^e−1≥3. Thus |Z|>2^(b+e−2). The same weak bound holds when s=+1. Therefore any known upper bound for |Z| makes the search exhaustive, not just a bounded guess; d is also bounded by b+e. The optimum over earlier fixed marks uses a=i, realizable by choosing the first i exponents in the lower-first-mark word all one.

At i=5 the smallest |Z| is 32,805=15·3^7. The minimum start gap is therefore **480**, not exponentially large. The following verifies optimality:

```python
best = None
for b in range(1,18):
    for e in range(2,18-b,2):
        for d in range(1,b+e):
            for s in (1,-1):
                if s==-1 and b<=d: continue
                Z=abs(3*(2**d-1)+s*2**b*(2**e-1))
                if Z and Z%3**7==0:
                    best=min(best or Z,Z)
assert best==32805
assert best*2**5//3**7==480
```

A concrete witness uses (d,b,e,s)=(4,3,12,+1) and total halvings 21:
     
    1587007 → 2380511 → 3570767 → 5356151 → 8034227 → 12051341 → 4519253 → 1655
    1586527 → 2379791 → 3569687 → 5354531 → 8031797 →   752981 →    1103 → 1655.
     
The halving words are (1,1,1,1,1,3,13) and (1,1,1,1,5,11,1), so only cumulative marks A_5,A_6 change. Both starts are prime to three. They can be placed in a common dyadic band, but this example does **not** claim all the intermediate sites are in that band or any of these sites belong to a nontrivial positive cycle.

## Separation still costs something

For two moved marks at i<j with separation k=j−i, the same formula replaces 3 by 3^k and the denominator by 3^(j+1). It forces 2·3^(k−1)|e, since the second term must be divisible by 3^k. If the directions oppose, the second term has at least 2^k times the first's magnitude: the two cumulative ladders force b≥d+k, and 2^e−1≥3^k. Thus cancellation never erases more than a fraction 2^(−k) of that later term. This is why adjacency, not simply depth, is a useful mark. The new obligation is to intersect the two-mark rival with the [actual band seam intervals](./collatz-marked-band-minima-and-seam-compatibility.md); endpoint coincidence alone is weaker.
