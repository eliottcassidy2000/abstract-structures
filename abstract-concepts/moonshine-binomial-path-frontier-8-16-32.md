# Binomial path frontiers: no conflict at 8 and 32, one forbidden pair at 16

Start with the [pinned-path product theorem](https://github.com/eliottcassidy2000/math/blob/cc684574b53b460d96b310e8cb2f8e241bf337f3/research/weil-wired-path-binomial-product-frontier.md): for two unit marks at distance d, all undominated all-prime multipliers are the divisibility-minimal products of d interior binomial coefficients from row P. Any selected multiset can be sorted to realize it as cut masses. Here are the exact frontier cardinalities for three more binary capacities:

| P | Number of undominated multipliers on a d-edge path |
|---:|---:|
| 8 | C(d+2,2) |
| 16 | 2C(d+3,3)−C(d+2,2) |
| 32 | C(d+4,4) |

This distinguishes the one-edge Pareto set from its repeated composition. At capacity 16 the factors 120 and 8008 are each undominated on their own, but whenever used together they can be replaced by 16 and 1820, reducing the multiplier by a factor of 33 with the same number of edges. There is **no other forbidden combination** at this capacity. The obstruction disappears at capacity 32.

## Certificates

At P=8, the one-edge minimal factors are 8,28,70. On primes (2,5,7) give each valuation weight 1; all three factors score 3. Every other factor is divisible by a minimal one. Positive weights prove all products are undominated, and repetition counts are recovered from v₅ and v₇.

At P=16 write A,B,C,D,E=(16,120,1820,8008,12870). Direct comparison with that binomial row gives exactly these five minimal factors. The identity BD=33AC excludes mixed products containing both B and D. On primes (2,3,5,7,11,13) use these two positive scores:
    
    weights          A   B   C   D   E
    (8,5,10,4,2,2)  32  39  32  32  32
    (2,1,1,2,2,1)    8   8   8  11   8

The first score proves every B-free product is globally undominated, and the second does the same for D-free products. These scores certify both families against *all* products, not just against one another, because they are minimized over the entire one-edge set. In the family without D, read C and E from v₇ and v₁₁, then B from v₃. In the family without B, read E from v₃/2, D from v₁₁−E, and C from v₇−D. The first score also shows that a B-containing product cannot equal a B-free product. Thus the intersection is exactly the products of A,C,E, giving the stated count.

At P=32 the minimal factors are (32,496,35960,10518300,601080390). On primes (2,3,5,13,17,19,23,29,31) the positive weights (24,3,6,12,14,14,14,18,24) give a common score of 120. Decode the fifth factor from v₁₇, the fourth from v₁₃, the third from v₂₉ after removing those, and the second from v₃₁ after removing those three. The remaining count is the first factor. Again all weak compositions are distinct and undominated.

These are exact finite-row certificates valid at arbitrary path length. They do not imply the same pattern at all binary capacities, nor do they solve an unrestricted wired optimization problem.

## Small replay for the one-edge lists and the cross-edge trade

```js
const tests = [
 [8, [8n,28n,70n]],
 [16,[16n,120n,1820n,8008n,12870n]],
 [32,[32n,496n,35960n,10518300n,601080390n]]
];
for(const [P,exp] of tests) {
 let x=1n, a=[];
 for(let j=1;j<=P/2;j++){x=x*BigInt(P+1-j)/BigInt(j);a.push(x);}
 const actual=a.filter(y=>!a.some(z=>z!==y&&y%z===0n));
 if(actual.join()!==exp.join())throw Error("one-edge frontier");
}
if(120n*8008n!==33n*16n*1820n)throw Error("mixed trade");
```
