# Signed Collatz table seams: exact choice spectrum at a common window

Consider the fixed exceptional Pell family with two verified length-32 fresh square joins. For the three signed table seams at 47, 727 and 8975, fix a legal window i and any rung k >= max(7,i+4). Let S(i) be the set of sign triples established by possibly different seeds of that one rung. Within a triple the original common-seed requirement is unchanged. The sign-choice function has **least period 1,992,628**. Per period the counts by |S(i)| are:

| number of choices | windows |
|---:|---:|
| 0 | 1,952,489 |
| 1 | 34,710 |
| 2 | 5,251 |
| 4 | 178 |

No other count occurs. The first four-choice window is **i=10155, rung 10159**, with fixed third sign minus. The first four-choice window with third sign plus is **i=11949, rung 11953**. Four means four alternative seeds, not one seed realizing opposite signs; at that window each positive result has an infinite progression. Neither a new square join nor a test of all seeds without the seam follows.

## Reason and replay

Start with the [same-window phase lists](https://github.com/eliottcassidy2000/math/blob/0478f49e3717bf8e0f32c48fd3c34daee9e1a259/research/heraclitus_collatz_same_start_all_three_signed_seams_exact_rungs.md). Use the two allowed phase branches e=0 or 5 mod 8, and the same branch (reduced modulo 4) at 25. The window rosters use bit 2v+s, where v is the phase branch (0 for e=0 mod 8), and s=0 is plus. A bit means that at least one local exponent representative survived. As in the pinned proof, the four local representatives can be combined via CRT once the branch is fixed, also with the exact rung and integral modulus. Their existence is all that is needed here; their multiplicity is deliberately forgotten.

At 25, the roster is [1,4,2,8] repeated five times: the local entry uniquely determines both the third sign and the shared exponent branch at every window. The other three projected rosters have periods 23, 121 and 179, so the complete choice mask repeats after 23*121*4*179. For each fixed branch the first and second signs are independent once past their local gates, and the last sign is forced. Thus the possible nonzero sizes are 1, 2, and 4. Every admitted sign triple gives an actual sufficiently large seed by the original CRT; using the phase menu as a mandatory screen for an **unmarked** square join would be invalid.

The following replaces the block starting at `const result=[]` in the pinned replay. The eight sign triples are indexed by their binary sign vector (plus = 0). The four-choice masks are 85 and 170. Individual masks 5, 10 and 34 occur 352, 360 and 945 times per stated period; their gcd is 1. Any least period must divide this period and the repetition factor must divide all three counts, proving minimality.

```js
const M=rows.map((R,j)=>R.map(z=>{let h=0;for(let b=0;b<2;b++)for(let s=0;s<2;s++)if(z[s].some(e=>j===1?e%8===[0,5][b]:j===2?e%4===b:true))h|=1<<(2*b+s);return h;}));
if(!M[2].every((v,i)=>v===M[2][i%4]))throw Error('mod-25 phase');M[2].length=4;
const F={},counts={};let d1=Array(9).fill(0);for(let i=0;i<1992628;i++){const [a,b,c,d]=M.map(T=>T[i%T.length]);let s=0;for(let v=0;v<2;v++)for(let x=0;x<8;x++){let t=2*v,h=x&1;if((a>>(t+(x>>2))&b>>(t+((x>>1)&1))&c>>(t+h)&d>>(t+h)&1)!==0)s|=1<<x;}
counts[s]=(counts[s]||0)+1;
if(s && F[s]===undefined)F[s]=[i,Math.max(7,i+4)];
let y=s,n=0;for(;y;y&=y-1)n++;d1[n]++;}if (d1.join()!=="1952489,34710,5251,0,178,0,0,0,0" ||
    [counts[5],counts[10],counts[34]].join()!=="352,360,945" ||
    F[85].join()!=="11949,11953" || F[170].join()!=="10155,10159")
  throw Error("window spectrum");
console.log({F,d1});
```

The [third-join census through 75 at later landings](https://github.com/eliottcassidy2000/math/blob/6610e56ecb71de5d9506eb987185a5796a653db5/research/collatz-third-square-join-later-blocks-excluded-through-75.md) is independent. These phase rosters can only subdivide that search if both the seam-marked and unmarked branches are retained.

The atlas connection is a common-witness question: the [single-modulus card](https://github.com/eliottcassidy2000/abstract-structures/blob/fe4537fd68d2a7b6a1e39a8082b84fafca08cf4f/concepts/guarded-computation/collatz-least-fixed-pair-signed-47-seams-and-covering-rungs.md) records which single 47 phase appears, not which Cartesian sign rectangle can share the same window. The new observation forgets counts of individual exponents but keeps each shared phase branch.
