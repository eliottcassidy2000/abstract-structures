# Six isolated unequal-slope guard collisions in the cap-291 hub

Start with the [mandatory-offset atlas](../concepts/fixed-fiber-ledger/gilbreath-hub-mandatory-offset-clock.md) and the [nonmirror affine census](https://github.com/eliottcassidy2000/abstract-structures/blob/0836272f18e4f386c047f561c01663037778a6dc/abstract-concepts/gilbreath-hub-affine-guard-collision-nonmirror-census.md). Its identical affine laws give infinite candidate progressions. Distinct slopes can instead collide at a single depth. In the same unique-widest-gap model, with guards p,q>2·10010 both attaining their individual last viable depth, **only six unequal-slope collisions have two prime guards**:

| Empty depth | Guards | Zero-based return | Block |
|---:|:--|---:|---:|
| 717 | 26921, 30697 | 345 | 5 |
| 810 | 26459, 27077 | 575 | 1 |
| 1372 | 47051, 31981 | 855 | 1 |
| 1425 | 24733, 31793 | 980 | 2 |
| 5243 | 169327, 114599 | 4888 | 1 |
| 16782 | 498497, 528299 | 3535 | 2 |

These are six unconditional empty depths for the reselected wheel model. In particular 717 is the smallest unequal-slope hit **in this model**, not the smallest known empty depth of any kind. The pair phases were independently checked with the physical endpoint subsets: the two allowed masks at their common marked block are 1&4, 3&4, 4&1, 4&3, 1&6, 6&1 respectively (bit masks).

**Exact reduction.** Write the optional slot as j=(d/D)m+t/(MD) using the offset geometry of the earlier card, M=10010, t=d(M+y−o)+D(o−v−M). For two disjoint digit masks at the same block and distinct slopes, the only possible depth is
```
m = (t₂D₁−t₁D₂) / [M(d₁D₂−d₂D₁)].
```
Check integrality, both depth congruences, physical slot range, and both guard primes. The two unique phases remain coherent because guard p>2M gives a strict widest actual interval whenever the modular widest gap has unique maximal slope. There are 55 distinct candidates through the integrality, depth, guard-size and slot checks, before primality; all operations are small integer tests. No arbitrary depth cutoff is used: each unequal-slope pair has at most one crossing. This does not exhaust ties in widest slopes, nonterminal depths, or multi-guard obstructions.

**Replay.** Generate the standalone `scan` from the pinned nonmirror card, returning its already-built map `G` as an additional field alongside `num, groups, pairs`. Run:
```js

const Af=scan(), Z=Array.from({length:5},()=>[]);
for(const [k,L] of Af.G){
 const [j,d_s,b_s]=k.split(":");
 const [dN,dD]=d_s.split("/").map(Number);
 const [bN,bD]=b_s.split("/").map(Number);
 for(const x of L){
  const d=dN*x.D/dD, t=bN*M*x.D/bD;
  if(!Number.isInteger(d)||!Number.isInteger(t))throw Error("scale");
  Z[Number(j)-1].push({...x,d,t});
 }
}
function prime(n){if(n<2||n%2===0)return n===2;for(let j=3;j*j<=n;j+=2)if(n%j===0)return false;return true;}
let hist={}, nraw=0, touched=0;const outputs=new Map, checked=[];
for(const [b,V] of Z.entries())for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){
 const x=V[i],y=V[j];if(x.a===y.a||x.s&y.s)continue;
 const D=M*(x.d*y.D-y.d*x.D);if(!D)continue;
 const N=y.t*x.D-x.t*y.D;if(N%D)continue;
 const m=N/D;if(m<1||(m-x.E)%x.D||(m-y.E)%y.D)continue;
 const p=x.b+M*(m-x.E)/x.D,q=y.b+M*(m-y.E)/y.D;
 if(p<=2*M||q<=2*M)continue;
 const slot=(M*x.d*m+x.t)/(M*x.D);
 if(!Number.isInteger(slot)||slot<0||slot>=m)continue;
 const key=[m,Math.min(p,q),Math.max(p,q)].join(":");
 nraw++;if(!outputs.has(key)){const yes=prime(p)&&prime(q);outputs.set(key,yes);if(yes)checked.push([m,p,q,slot,b+1,x.a,y.a]);}
}
checked.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(nraw!==55||outputs.size!==55||JSON.stringify(checked)!==JSON.stringify([[717,26921,30697,345,5,5921,6003],[810,26459,27077,575,1,1609,2983],[1372,47051,31981,855,1,751,4161],[1425,24733,31793,980,2,977,1357],[5243,169327,114599,4888,1,1983,7459],[16782,498497,528299,3535,2,4003,5429]]))throw Error("crossings");

```
The guards are primes in a sieve model; nothing here constructs actual consecutive-prime runs or resolves Gilbreath.
