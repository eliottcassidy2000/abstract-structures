# Eight-way roughness conflict with the original five mixed tapes

The [82-placement census](https://github.com/eliottcassidy2000/abstract-structures/blob/8b6fa0c188be39a4563871be30f5c54919c00cdf/concepts/local-update-global-read/gilbreath-roughness-forbidden-triples-and-prime83.md) needs at most triples within its bounded spread. This does not survive widening the spread, even if all five tapes are unchanged. Use the original A,c,A,C,C order. There are eight named internal holes such that every proper subset can jointly avoid any finite prime cutoff along with all 235 marks, but the full eight cannot. This is a finite admissibility statement; it does not assert occurrence on primes.

| Block, local offset | Residue mod 97 after shifting |
|---|---:|
| (4,12) | 20 |
| (2,282) | 47 |
| (2,94) | 53 |
| (1,162) | 65 |
| (5,200) | 70 |
| (4,168) | 79 |
| (2,126) | 85 |
| (3,162) | 87 |

## One-prime surgery

The base starts are `(0, 2346030053736, 2626695451380, 4018959046228, 5793662827078)`. These eight sites are a subset of its [21-hole compatible set](https://github.com/eliottcassidy2000/abstract-structures/blob/f21dcc964f21d9dc269e228792ae69484f13a0a9/concepts/local-update-global-read/gilbreath-cheapest-fences-maximal-roughness.md). Keep those starts at every prime ≤243 except 97. At 97 use shifts `(0,56,22,8,64)`. For an explicit increasing lift, let Q be the product of primes ≤243 except 97 and add Q times `(0,70,158,231,267)` to the original starts. This keeps the taped intervals pairwise disjoint and achieves exactly the listed shifts. The 235 marks then miss exactly the eight residues in the right-hand column, with one hole of the chosen set covering each. Every proper subset still misses one at 97. At all other primes ≤243 the full eight keep the original compatible residue pattern, and above 243 there are too few sites to fill the wheel. The replay directly verifies every claim without relying on the search or assuming primality. The resulting spread is intentionally not optimized.

This exceeds the four-site witness on [unchanged A tapes](https://github.com/eliottcassidy2000/math/blob/cf9236922f00cb797c1e7532dda6f8fd41b6a536/research/riemann-gilbreath-four-hole-conflict-five-original-tapes.md) in arity, while retaining the mixed tape types. The underlying difference from an unrestricted CRT hypergraph construction is that only four block-shift coordinates were chosen at the target prime: the 235 individual marks were not assigned residues independently.

Three archive bridges:
- [Pell-tail CRT conditioning](https://github.com/eliottcassidy2000/math/blob/b5dd1469f3db5144db3bf7aa4ac22636a4ad6f8e/research/erdos_straus_pell_tail_fixed_crt_conditioning_20261214.md) motivates isolating one prime while preserving the entire other local register.
- [Golay relation quotients](https://github.com/eliottcassidy2000/math/blob/b5dd1469f3db5144db3bf7aa4ac22636a4ad6f8e/04-computation/experiments/golden_signed_relation_geometry_20261019.py) motivate tracking the named carrier: eight missing residues do not imply an eight-way conflict unless each is occupied by a distinct eligible position.
- [Golden-quintic pentagon carry](https://github.com/eliottcassidy2000/math/blob/b5dd1469f3db5144db3bf7aa4ac22636a4ad6f8e/05-knowledge/results/golden_quintic_polarized_pentagon_20261209/README.md) gives another example of a simultaneous obstruction lost by coarser tests. Here all seven-site tests really are passed; the eighth coordinate cannot be inferred from them.

## Replay

Use the literal six `X` tape arrays from the [dimension census](https://github.com/eliottcassidy2000/math/blob/5b545d156b90929ec3eb9ab381cdf29ca9ce899e/research/gilbreath-five-fence-roughness-dimension-census.md), with indices A,B,C,a,b,c. The following is an exact finite certificate:

```js

const T=[0,5,0,2,2], h=[0n,2346030053736n,2626695451380n,4018959046228n,5793662827078n];
const s=[0,56,22,8,64], J=[[4,12],[2,282],[2,94],[1,162],[5,200],[4,168],[2,126],[3,162]];
const P=Array.from({length:242},(_,i)=>i+2).filter(p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true;});
const Q=P.filter(p=>p!==97).reduce((m,p)=>m*BigInt(p),1n);
const k=[0n,70n,158n,231n,267n], z=h.map((x,i)=>x+Q*k[i]);
const A=T.flatMap((t,i)=>X[t].map(x=>z[i]+BigInt(x)));
const W=J.map(([i,x])=>{
 const tape=X[T[i-1]];
 if(x<=0||x>=tape.at(-1)||tape.includes(x))throw Error("not an internal hole");
 return z[i-1]+BigInt(x);
});
if(A.length!==235||W.length!==8||new Set([...A,...W]).size!==243||z.some((x,i)=>i>0&&x-z[i-1]<300n))throw Error("offsets");
if(String(z.map(x=>Number(x%97n)))!==String(s))throw Error("target shifts");
const missing=(A,p)=>{
 const q=BigInt(p), covered=new Set(A.map(x=>Number(x%q)));
 return Array.from({length:p},(_,i)=>i).filter(r=>!covered.has(r));
};
if(String(missing(A,97))!=="20,47,53,65,70,79,85,87")throw Error("mark wheel");
if(String(W.map(x=>Number(x%97n)))!=="20,47,53,65,70,79,85,87")throw Error("hole wheel");
for(const p of P){
 if(!missing(A,p).length)throw Error("marks not admissible");
 if(p!==97&&!missing([...A,...W],p).length)throw Error("other bad prime");
 for(let i=0;i<8;i++)if(!missing([...A,...W.filter((_,j)=>j!==i)],p).length)throw Error("proper subset");
}
```
