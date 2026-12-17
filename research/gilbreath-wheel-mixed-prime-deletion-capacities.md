# Gilbreath wheels: mixed prime capacities and smaller sharp thresholds

The [four-prime parity improvement](https://github.com/eliottcassidy2000/math/blob/a4ba7440ffa99287fbb8884c8762b928f5fd6661/research/fermat-gilbreath-four-large-primes-sharp-40-and-even-spacing.md) applies to the [two-prime scan](https://github.com/eliottcassidy2000/abstract-structures/blob/f5afd7cc712f8415c58712b972b57fe1b3f0cdb5/research/gilbreath-two-large-extra-primes-sharp-17-19-wheel-locks.md) and the [three-prime scan](https://github.com/eliottcassidy2000/math/blob/23b8b196820470784e644995fbe814612c1c6863/research/gilbreath-three-large-extra-primes-sharp-7-11-wheel-locks.md). It also gives asymmetric thresholds when an individual extra prime can delete two or three sites. All claims below are for finite sieve sequences with the sieve primes themselves retained, not for consecutive primes.

## Equal-budget sharp lock depths

| old base | extra primes | fold L | new sufficient strict lower bound on each added prime | old sufficient bound |
|---|---:|---:|---:|---:|
| 7# | 2 | 24 | 60 | 124 |
| 11# | 2 | 40 | 105 | 220 |
| 13# | 2 | 44 | 130 | 268 |
| 17# | 2 | 52 | 164 | 330 |
| 19# | 2 | 62 | 209 | 420 |
| 7# | 3 | 36 | 89 | 180 |
| 11# | 3 | 42 | 117 | 238 |
| 7# | 4 | 40 | 99 | 99 |

The fold count is exact for every eligible bank in this table; the thresholds on prime size are sufficient, not claimed minimal.

## Mixed capacities

Let δ_p(j) be the minimum span of j+1 consecutive old wheel sites; compute it as the minimum sum of j consecutive gaps in the cyclic wheel. The first three values are 2, 6, 8 for each base in the table. If a prime q deletes j+1 sites in an interval, the sites are q times j+1 old wheel survivors; their span is at least qδ_p(j). This uses invertibility of q modulo p#, not merely odd spacing.

Suppose the old tape with at most d arbitrary isolated deletions has binary-lock depth at most L, and the true initial prefix keeps its leading 1 and matches a binary tail by L. Let D be the maximum sum of L+d old gaps, and P the last prefix site needed to certify the initial seam. For each extra prime q give it a capacity j_q≥1. If qδ_p(j_q)>D, qμ_p>P, and the capacities sum to at most d, the augmented wheel locks by L and has leading 1 forever. Here μ_p is the first old wheel survivor after 1: the smallest possible deleted multiple of q is μ_p q, as q itself is retained.

A depth-L tail cell starts at a surviving site and uses L+2 surviving sites. Consider L+d+2 old sites from that anchor. The L+d+1 sites after the anchor span at most D; their deletion count is at most the sum of capacities, leaving enough sites. The cell therefore appears in a local pattern covered by the old exhaustive scan. A cell starting before the old periodic tail stays within the unedited prefix through its certified seam. Binary rows are absorbing, and once the tail is binary the leading 1 remains 1.

For exactness in the equal-budget table, take a nonbinary fold-(L−1) cell of a maximizing isolated deletion pattern. It uses L+1 new sites and at most d extra deleted sites, thus spans at most L+d old gaps. Translate by multiples of p# to assign the prescribed deleted sites to distinct extra primes by CRT. Each assigned prime's next old multiple is at least 2q away, so it cannot remove anything extra in the window. Any unassigned prime can choose a residue avoiding the window (the number of old sites in these witness windows is less than each eligible prime). Move the window above all retained primes. This embeds a bad cell at L−1 for each bank.

Some concrete mixed bounds:
- On 7#, **two** added primes both above 33 give lock by **40**, by capacities (2,2). Alternatively one above 99 and one above 99/4 give the same upper bound, by (1,3).
- On 7#, two primes above 89 and 89/3 respectively give lock by **36**, by (1,2).
- On 11#, two primes above 117 and 39 respectively give lock by **42**, by (1,2).

These mixed statements are upper bounds only. Multiple deletions by one prime impose extra constraints on positions; the distinct-prime CRT sharpness proof does not directly extend.

## The long-gap boundary does not need periodicity

For any even gap tape with a distinguished gap of size A, let b_t be the entry just to its right at fold t, calculated from the untouched right half alone. The distinguished address obeys a_(t+1)=|a_t−b_t| exactly, so a_t≥A−Σ_{i<t} b_i. A tail bounded by C drives at most C per step, regardless of periodicity, so the distinguished address stays nonbinary whenever A−tC>2. For an arbitrarily long finite constant block C immediately on the right, b_0=C and subsequent b_t vanish as long as the dependency cone stays inside that block. If A−C>2 the obstruction stays put for that entire time. The remainder of the tape can be aperiodic. This is a synthetic obstruction and does not construct such blocks among actual primes.

## Archive checks

- [Height and divisibility in the arithmetic tensor argument](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex): compare a spacing lower bound with a physical span upper bound; counting modular coincidences alone has no force.
- [Nonperiodic odd-characteristic Rule 30 interface](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/cauchy_rule30_odd_characteristic_15_entropy_20261211.md): the boundary read is causal; isolate the side that supplies its inputs instead of assuming the rest of the tape periodic.
- [Seven-hull terminal offset bank](https://github.com/eliottcassidy2000/math/blob/6271807d3d2e9fbbfb790dfc1860b7eee7a4cb76/research/gilbreath-seven-hulls-499-wheel-optimal-terminal-offset-bank.md): count only positions eligible for the relevant role. The surviving first site is an anchor, not an extra eligible deletion.

## Exact diameter replay

Compute the minima, diameters and prefix endpoints below; the cited lock replays supply L. In the output b lists bounds for per-prime capacities 1, 2 and 3.

```js
const cases={7:[[2,24],[3,36],[4,40]],11:[[2,40],[3,42]],13:[[2,44]],17:[[2,52]],19:[[2,62]]};
function extent(g,n,takeMin=false){
 let s=0;for(let i=0;i<n;i++)s+=g[i%g.length];
 let z=s;
 for(let j=0;j<g.length;j++){
 s+=g[(j+n)%g.length]-g[j];z=takeMin?Math.min(z,s):Math.max(z,s);
 }
 return z;
}
let g=Uint8Array.of(2);
for(const p of [2,3,5,7,11,13,17,19]){
 if(p>2){let s=1,v=0,k=0,gs=new Uint8Array(g.length*(p-1));for(let m=0;m<p;m++)for(const x of g){s=(s+x)%p;v+=x;if(s){gs[k++]=v;v=0;}}if(k!==gs.length||s!==1||v!==0)throw Error("wheel");g=gs;}
 if(!(p in cases))continue;
 let mu=g[0]+1;
 for(const [d,L] of cases[p]){
  const D=extent(g,L+d);
  let i=0,x=1;while(x<=p)x+=g[i++%g.length];for(let r=0;r<=L;r++)x+=g[i++%g.length];
  const b=[1,2,3].map(j=>Math.max(D/extent(g,j,true),x/mu));
  console.log({p,d,L,N:g.length,D,prefix:x,mu,delta:[1,2,3].map(j=>extent(g,j,true)),b});
 }
}
```
