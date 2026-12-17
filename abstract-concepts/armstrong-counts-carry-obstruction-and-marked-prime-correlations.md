# Narcissistic numbers have no multidigit twins

The sequence Eliott supplied is the per-base count of positive pluperfect digital invariants (PPDIs), not a list of decimal fixed points. A base-b number of length k is a PPDI when it is the sum of the kth powers of its digits. I read every entry in [Dik Winter's base-2 through base-16 table](https://deimel.org/rec_math/dik2.htm), verified its digit length, range, and fixed-point identity in BigInt, and checked uniqueness in each base: **1,351 positive entries**, including the single-digit ones. The source describes the enumeration as complete; verifying its entries is not an independent exhaustive search for omissions. The counts agree with [OEIS A068072](https://oeis.org/A068072). Base 15 is **202** positive entries, or **203** if zero is included for that base. Including zero uniformly adds one to *every* row.

## The complete requested run, with independent derived statistics

“Gap >1” is the least gap greater than one *between successive multidigit entries* in the table; “+1 pairs” excludes single-digit entries. The final column asks a different question: whether the count itself happens to be a multidigit PPDI, in any base. Testing bases 2 through the count is exhaustive for that column; higher bases make it a single digit.

| Base | Positive count | Factorization | Multidigit count | Two-digit count | Max length | +1 pairs | Gap >1 | Count itself a multidigit PPDI |
|---:|---:|---|---:|---:|---:|---:|---:|---|
| 2 | 1 | 1 (unit) | 0 | 0 | 1 | 0 | – | none |
| 3 | 5 | 5 | 3 | 2 | 3 | 0 | 3 | 12_(3) |
| 4 | 11 | 11 | 8 | 0 | 4 | 1 | 6 | none |
| 5 | 17 | 17 | 13 | 2 | 14 | 1 | 5 | 122_(3), 14_(13) |
| 6 | 30 | 2×3×5 | 25 | 0 | 18 | 4 | 31 | none |
| 7 | 59 | 59 | 53 | 4 | 23 | 4 | 7 | none |
| 8 | 62 | 2×31 | 55 | 2 | 29 | 4 | 32 | 332_(4) |
| 9 | 58 | 2×29 | 50 | 2 | 30 | 10 | 9 | 37_(17) |
| 10 | 88 | 2×2×2×11 | 79 | 0 | 39 | 8 | 36 | none |
| 11 | 134 | 2×67 | 124 | 2 | 45 | 10 | 11 | 251_(7) |
| 12 | 87 | 3×29 | 76 | 2 | 51 | 6 | 96 | none |
| 13 | 201 | 3×67 | 189 | 6 | 61 | 12 | 13 | none |
| 14 | 103 | 103 | 90 | 0 | 64 | 4 | 549 | none |
| 15 | 202 | 2×101 | 188 | 2 | 67 | 10 | 15 | none |
| 16 | 293 | 293 | 278 | 0 | 73 | 19 | 29 | 217_(138) |
| 15, counting zero | 203 | 7×29 | 188 | 2 | 67 | 10 | 15 | none |

Examples of the ordinal/value split: the count 62 is also 332 in base 4, and 134 is 251 in base 7; both satisfy the cubic identity. The count 293 is independently (2,17) in base 138 because 2·138+17=2²+17². Likewise 17 is 122 in base 3 and 14 in base 13; 58 is (3,7) in base 17. There is one more exact internal link: 29=25 in base 12 is itself a two-digit PPDI (2²+5²), so the base-9 and base-12 totals 58 and 87 are respectively two and three times that base-12 fixed point. The positive base-15 count 202 is twice 101, the prime b²+1 that explains the absence of two-digit fixed points at base ten. These are equalities across different roles, not explanations of the totals. The **literal digit string** 203 is a PPDI in base 4 with decimal value 35, since 2³+0³+3³=35; it is not the decimal count 203. The string 103 is a PPDI in base 5 with decimal value 28. Also 58=2·29 and 87=3·29, while 134=2·67 and 201=3·67: two exact 2:3 ratios among counts, not evidence of a cross-base recursion.

## Carry theorem: gap 1 is rigid; gap 2 is impossible

For positive multidigit PPDIs in any single base:

1. Two can be one apart only by replacing the final digit zero by one, and this replacement always works.
2. Two **cannot** be two apart.

One may restrict to a common digit length k≥2. If adding one or two creates a new digit, the result is b^k or b^k+1, whose digit-power sum is 1 or 2. Base 2 has no multi-digit PPDIs: the sum of the powers is at most k<2^(k−1) for k≥3, and the two positions at k=2 can be checked directly. Assume b≥3.

For +1 without a carry, (c+1)^k−c^k=1 forces c=0. With a carry, the rise of the first nonmaximal digit is at most (b−1)^k−(b−2)^k, and the reset of even one b−1 digit consumes (b−1)^k, so the total digit-power sum cannot rise by one.

For +2 without a carry, the final digit power rises by at least 2^k>2. If a carry leaves remainder 1 from final digit b−1, the maximum total rise is (b−1)^k−(b−2)^k + 1 − (b−1)^k≤0. It remains to add 2 to final digit s=b−2, leaving remainder zero. If the carry goes through another maximal digit, the total change is already negative. Otherwise the penultimate digit u increases by one, and the required equation is
```
(u+1)^k − u^k − s^k = 2,    0≤u≤s.
```
When u<s the left side is nonpositive. When u=s, reduction modulo s forces s to divide 1. The only candidate is b=3,k=2, with the two words 11 and 20; neither is a PPDI. This proves the gap-2 exclusion globally, not just up to base 16. Gap 3 really occurs: 12 and 22 in base 3 represent 5 and 8.

## A precise arithmetic bridge: the two-digit slice is a sieve

Write the two digits as x,y. Completing squares in bx+y=x²+y² gives
```
(2x−b)^2 + (2y−1)^2 = b²+1.
```
Every odd prime divisor of b²+1 is 1 modulo 4. If b is even, one of the signed square coordinates is even; assign it to 2x−b and take the other positive. If b is odd both coordinates are odd; take the second positive, noting 2 has valuation one in b²+1. In either case the sum-of-two-squares formula gives τ(b²+1) representations under those restrictions. Exactly the two with first coordinate ±b and second coordinate 1 are out of digit range; the others give valid digits. Thus the two-digit count is τ(b²+1)−2. In particular, infinitely many bases with **no two-digit** PPDI is equivalent to Landau's open n²+1 prime problem. This is not a reduction of the twin-prime conjecture to Landau's question, and it says nothing about nontrivial fixed points of three or more digits in those bases.

For the marked two-base version, compare b²+1 and (b+h)²+1 modulo an odd prime p. Their forbidden root sets overlap fully if p divides h, and otherwise can overlap only when p divides h²+4. Subtract the equations: 2b+h=0 modulo p, and substitution gives h²+4=0. When h is nonzero and this condition holds there is exactly one shared root. This is an exact analogue of the collision accounting in the [parallel twin-pair sieve](https://github.com/eliottcassidy2000/math/blob/18b975f1572787ac7538ddfabfc41dc9b765d951/research/hardy-littlewood-triangle-deficit-from-almost-all-parallel-quadruples.md), but with a **quadratic resonance** rather than equality of the linear marked offsets. It supplies local factors, not the signed prime estimate. The decisive distinction: the narcissistic gap-2 exclusion is a finite carry obstruction, while the actual twin shift is locally admissible. Additional wheel checks alone cannot turn admissibility into cancellation.

## Why the positions have to stay marked

A histogram determines every digit-power sum and therefore proposes at most one value of a given length and base. It does not determine the ordered word. For two digits there is an actual positive/negative alias against any fixed finite modulus bank: choose c≥2 congruent to 1 modulo the common multiple M and base b=1+c(c−1). The numeral (1,c) is a PPDI, whereas (c,1) has the same histogram and all power sums and differs in value by (c−1)(b−1), a multiple of M. Only the first ordering works.

There is also a literal four-mark obstruction in a fixed radix. Fix a lag h≥5, a modulus bank, and any finite list of position periods. In one binary-digit block put ones at L,L+2,L+h,L+h+2. In a second block move the last pair together to L+h+T,L+h+T+2. Choose T>h a multiple of all position periods and of the multiplicative order of the radix modulo the coprime part of the common modulus; choose L large enough to absorb its nonunit part. Pad the blocks enough to avoid pairs crossing boundaries at lags 2 or h. Arbitrarily many repetitions, with the same isolated leading 1 if needed, have exactly the same digit histogram and power sums, integer residues, digit marginals on each prescribed position period, and exactly two lag-2 pairs per block. But the number of two lag-2 pairs separated by h is one per block on the first tape and zero on the second. These are synthetic binary tapes, not prime tapes. The retained four-position incidence is the information that the current Hardy–Littlewood proof target needs.

## Prior-session connections, with scope

- **1:** the [certified Gilbreath wall value](https://github.com/eliottcassidy2000/abstract-structures/blob/0e419047335d335df8b4fd62564afe742234dea8/research/gilbreath-packed-15-phase-fault-prime-chain-through-2999999.md) is 1 along the finite chain. Digit-power fixedness has a different recurrence.
- **5:** in base 3, 5 is both the total number of positive PPDIs and their first multidigit value. The degree-2 Moore object C5 is separately the [square-sum pentagon with vertices 1,3,6,10,15](https://github.com/eliottcassidy2000/math/blob/6bea75d9c3cb7b9354aafe9d642a1556e4a5a489/05-knowledge/results/erdos_11_23_51_square_sum_25_32_20261129/replay.py).
- **11,17:** these are the [first noisy readout moduli](https://github.com/eliottcassidy2000/abstract-structures/blob/25beee2bd7192c4f4ef7923f9ebe991102349871/research/gilbreath-four-mask-modulus-first-three-four-read-threshold.md) for four and three prepared reports, not counts of fixed points.
- **30:** independent square-sum cutoff: the [first triangle](https://github.com/eliottcassidy2000/math/blob/6bea75d9c3cb7b9354aafe9d642a1556e4a5a489/05-knowledge/results/aliquot_square_sum_birth_coincidences_20261130/verify.js) is {6,19,30}, with edge sums 25,36,49. The use of squares is real; the threshold identity is only numerical.
- **59,62:** one exact two-source link uses the twin primes 59,61: s(2·59)=s(61²)=62 for the aliquot sum s, the [archived twin-collision pattern](https://github.com/eliottcassidy2000/math/blob/6bea75d9c3cb7b9354aafe9d642a1556e4a5a489/04-computation/experiments/aliquot_chains_abc_20261026.out). Independently 59 is the [primitive read cost at distance 42](gilbreath-mod-twenty-exact-bank-count-and-irreducible-slice.md) in the modulus-20 model. Neither equality gives a prime count.
- **88:** the [hidden alternating-plane replay](https://github.com/eliottcassidy2000/math/blob/05e2eb0593baa24890db9c9233001f8d0c480cbc/research/frieze-hidden-pairing-single-zero-count-tomography.md) has 88 vanishing ordered pairs in a depth-two plane with its radical removed. This is a separate exact count.
- **134:** the [rainbow square-sum cycle sieve](https://github.com/eliottcassidy2000/math/blob/6bea75d9c3cb7b9354aafe9d642a1556e4a5a489/research/gilbreath-induced-ten-cycle-prime-sieve-and-twelve-site-bound.md) makes 134 a necessary full-gap cap for an induced rainbow C12 on consecutive odd primes, not an attained example or an identity of invariants.
- **201:** [deleting either of two marked pairs from the Paley tournament on 11 vertices](https://github.com/eliottcassidy2000/math/blob/6bea75d9c3cb7b9354aafe9d642a1556e4a5a489/01-canon/theorems/CONJ-002-paley-ham-paths.md) gives 201 directed Hamilton cycles in each nine-vertex residue. This is a marked counterexample to a naive spectral-count prediction, not a digit count.
- **103:** the [marked quartet](https://github.com/eliottcassidy2000/math/blob/6bea75d9c3cb7b9354aafe9d642a1556e4a5a489/05-knowledge/results/repunit_pivot_crossing_64_20261208/replay.cjs), 101,103,107,109, is symmetric about 105 and contains two twin pairs. The actual arithmetic evidence is the common configuration of offsets −4,−2,2,4, not the recurrence of the label 103.
- **293:** the [archived prime pair](https://github.com/eliottcassidy2000/math/blob/6bea75d9c3cb7b9354aafe9d642a1556e4a5a489/05-knowledge/results/prime_pair_13_293_even_leg_triangle_20261204/README.md) uses 293=21·13+20. Its independent identity 293=2²+17² is the base-138 PPDI above; neither transfers the pair's aliquot or tournament predicates. For **58, 87, 202 and 203**, the intrinsic arithmetic and exact cross-base checks in the table avoid relying on an unverified archive match.

## Replay on the primary table

Pass the text of Winter's table (the code block or page text) to this function. It checks all listed words, without an exhaustive search over words omitted from the table.

```js
function checkWinter(text) {
 const seen=new Map();let b=0,k=0;
 for(const raw of text.split(/\r?\n/)){
  const s=raw.trim(), m=/^b\/n\s*=\s*(\d+)\s*\/\s*(\d+)$/.exec(s);
  if(m){b=+m[1];k=+m[2];continue;}
  if(!b||!(/^[0-9A-F]+$/.test(s)))continue;
  const d=[...s].map(c=>BigInt(parseInt(c,16)));
  if(d.length!==k||d[0]===0n||d.some(x=>x>=BigInt(b)))throw Error(s);
  const n=d.reduce((a,x)=>a*BigInt(b)+x,0n);
  if(n!==d.reduce((a,x)=>a+x**BigInt(k),0n))throw Error(s);
  if(!seen.has(b))seen.set(b,new Set());
  if(seen.get(b).has(n))throw Error("duplicate "+s);
  seen.get(b).add(n);
 }
 const counts=Array.from({length:15},(_,i)=>seen.get(i+2)?.size||0);
 if(counts.join()!=="1,5,11,17,30,59,62,58,88,134,87,201,103,202,293")throw Error(counts);
 for(const [b,v] of seen)for(const n of v)if(n>=BigInt(b)&&v.has(n+2n))throw Error("gap 2");
 return counts;
}
```
