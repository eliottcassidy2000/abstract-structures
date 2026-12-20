# A height barrier at every depth, and the next sharp admissible rows

Use half-gaps g_i=(p_{i+1}−p_i)/2 from consecutive primes all above 3. Depth 0 is the half-gap row. A run here contains only positive multiples of 3. Zeros do not count.

## Uniform height barrier

For a block with half-gaps ≤H, every cell built from that block at depth ≥1 is ≤H−1. If H≡1 mod 3 and H≥4, the sharper bound is **H−2 at every depth ≥1**. The only pair of gaps that could produce H−1 is {1,H}. But in either order the two increments are both 1 mod 3 in half-gap coordinates, so the underlying three prime sites cover all residues mod 3. The absolute difference of two nonnegative heights bounded by B is again at most B; induction propagates the first-row bound without any assumption on later signs.

Hence at cap 4 **no positive multiple of 3 appears at any positive depth**. At cap 7 every positive multiple of 3 at positive depth is exactly 3, so the binary forced-color diagnostic applies to these runs unchanged from cap 6. At cap 10 no positive multiple of 9 appears at any positive depth. These are not assertions that a finite gap cap controls an unbounded prime sequence.

## Sharp upper bounds from all-prime admissibility

Continue [Littlewood's depth 2–7 certificate](https://github.com/eliottcassidy2000/math/blob/0d9f54c4597b615d809e093a03ce261601b8311f/research/littlewood-gilbreath-positive-three-runs-deep-capped.md). Through depth 11 the resulting new ceilings for prime starts above 31 are:

| Depth | H=5 | H=6 |
|---:|---:|---:|
|8|7 (2 words)|8 (8 words)|
|9|8 (4 words)|10 (6 words)|
|10|5 (2 words)|7 (22 words)|
|11|13 (2 words)|13 (2 words)|

Parentheses count oriented extremal half-gap words, not residues or prime realizations. At depth 11 the same two reversed words attain both bounds; neither uses a gap 6. The wheel through 11 **alone** gives 14 at cap 5 and depth 11, and 14 at cap 6 and depth 9. Thus the small extra primes can matter even after enforcing all comparison heights. These improvements were also compared against a separate compressed-state wheel that merges prefixes by current residue and right-edge height vector.

For the upper bound, trace each surviving word in the prefix tree; both tests are hereditary. A new half-gap appends a site, updating its surviving initial residue classes, and the right-edge height vector computes exactly one new depth-d cell as soon as that depth exists. Every actual run gives a prefix surviving both tests. For sharpness **in the admissibility model**, each following word survived every test prime through 31. It has at most 25 sites, so primes beyond 31 cannot obstruct. This does not guarantee that its sites are simultaneously prime.

- H=5, d=8: `[1,2,3,4,3,2,1,5,4,5,4,5,4,3,2]`.
- H=6, d=8: `[1,6,2,6,1,6,2,6,6,1,5,3,4,3,3,5]`.
- H=5, d=9: `[3,4,5,4,5,1,5,4,5,1,5,1,5,4,5,1,5]`.
- H=6, d=9: `[1,6,6,2,6,1,6,2,6,6,1,2,3,3,1,6,5,4,6]`.
- H=5, d=10: `[1,5,1,2,1,5,1,5,1,5,4,5,1,5,4]`.
- H=6, d=10: `[1,6,3,3,5,4,3,5,1,6,6,2,1,6,6,2,3]`.
- H=5, d=11: `[1,5,4,5,4,5,4,5,1,5,1,5,4,5,1,5,1,5,4,3,2,1,2,3]`.
- H=6, d=11: `[1,5,4,5,4,5,4,5,1,5,1,5,4,5,1,5,1,5,4,3,2,1,2,3]`.

Through 30 million, at depths 8,9,10,11 the largest actual runs were respectively (2,1,1,0) at cap five and (3,1,1,1) at cap six (starts above 31).

```js
const go=(H,d,ps)=>{const init=ps.map(p=>2**p-2);const X=[],E=[], totals=[];let best=0,word=[],n=0,ends=0;
function go(t,M,a){++n;const k=X.length, ell=k-d;if(ell>0&&ell>=best){if(ell>best){best=ell;ends=0;word=X.slice();}ends++;}
for(let h=1;h<=H;h++){const b=[h];for(let i=0;i<Math.min(k,d);i++)b.push(Math.abs(b[i]-a[i]));if(k>=d&&(b[d]===0||b[d]%3))continue;const u=t+2*h,R=[];let i=0;for(;i<ps.length;i++){const p=ps[i],m=M[i]&~(1<<((p-u%p)%p));if(!m)break;R.push(m);}if(i!==ps.length)continue;X.push(h);go(u,R,b);X.pop();}}
go(0,init,[]);return {H,d,n,best,word,ends};};
for(let d=8;d<=11;d++)for(let h=5;h<=6;h++)
  console.log(go(h,d,[3,5,7,11,13,17,19,23,29,31]));
```

## Three structural comparisons

- [March near-transitive monodromy](https://github.com/eliottcassidy2000/math/blob/1e985a80bc144fab0babaa912de816cd0342fd6e/04-computation/monodromy_full_omega_s90b.py): its conflict graph retains every directed odd cycle, not just triangles. Our first modulus eliminates a forbidden adjacent pair outright, but a larger wheel sees long wraps invisible to that local exclusion.
- [July toothpick recurrence](https://github.com/eliottcassidy2000/math/blob/1e985a80bc144fab0babaa912de816cd0342fd6e/04-computation/perron_toothpick_klein_S315.py): the saved signed boundary register compares a local pulse to the global orbit; here propagating the cap-four bound only needs a scalar maximum, while the exact sharp positive-run search needs the complete right edge.
- [October equal-chain window](https://github.com/eliottcassidy2000/math/blob/1e985a80bc144fab0babaa912de816cd0342fd6e/05-knowledge/results/gold_chain_window_capacity_20261019/EXACT_WINDOW_CAPACITY_AND_MATCHING_GAP.md): its fixed-suffix pairing uses a declared exterior. A safe prefix quotient here likewise keeps the whole future-relevant exterior (the wheel residue and right-edge heights); merging states that agree in height alone can conflate different forbidden next sites.

No claim of a proof of Gilbreath or a prime-tuples theorem.
