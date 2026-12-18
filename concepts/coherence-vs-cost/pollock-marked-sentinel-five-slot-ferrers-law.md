# Four slots miss exactly which five-slots? A marked Pollock preference test

**Scope.** A finite modular majority half-bank, not an integer Pollock representation theorem. We extend the [four-slot tripartite test](https://github.com/eliottcassidy2000/math/blob/2d5b082a9b049910d671f6089cf2e3583de916ea/research/pollock-three-factor-sentinel-cube-four-slot-tournament-test.md) and the [cross-Ferrers census](https://github.com/eliottcassidy2000/math/blob/8cc6ff3d1ff4cd72d92eb882dbb338057784bc6a/research/cauchy-pollock-cross-ferrers-majority-bank-exact-census.md).

## Exact arithmetic realization up to any fixed length

Fix a maximum number H of summands. In each prime factor use magnitudes 1,(H+1),(H+1)^2,...,(H+1)^(d−1), and choose distinct primes p > H(H+1)^(d−1) for the corresponding d. Allow zero and either sign. In any sum of at most H labels there is no modular wrap, so a zero first moment is an integer zero sum. The coefficient of the lowest power is a multiple of H+1 of absolute value at most H, hence zero. Induction shows each magnitude balances separately. The cubic moment then vanishes automatically. Thus, on this palette through length H, first-and-third zero is **equivalent** to literal balance in the signed magnitude coordinates. Periodic lifts let repeated labels denote different positive indices. This does not assert that arbitrary palettes have the same property at five slots.

The majority bank contains all labels with positive total sign tally, and one orientation of each zero-tally mixed pair across distinct factors (excluding the origin). Literal balance forces every participating label to have tally zero, so the labels give a directed circulation. With no loops or opposite arcs, a five-label circulation is a directed 5-cycle: it cannot split into two cycles of lengths at least three. Likewise the four-slot test detects directed 4-cycles. At six slots one must also account for doubled triangles, even without a simple 6-cycle.

## What the marked third factor detects

Any 5-cycle in a tripartite orientation has part multiplicities (2,2,1): no three vertices of the same part fit on a 5-cycle. Fix its unique-part vertex c and choose the order A,B in which the other parts first occur. For a in A let R_a be its outgoing neighbors in B, and let B^- be the vertices b in B with b → c. The exact contribution for ordered distinct a,a' with c → a is

$$|R_a \setminus R_{a'}|\,|R_{a'}\cap B^-|.$$

The cycle is c → a → b → a' → b' → c, where b is chosen from the difference and b' from the intersection. The two choices cannot coincide. Sum over a,a', both A/B orders and all c. Each directed 5-cycle is counted once, with c canonical. In particular, nested neighborhoods (the four-slot condition in the cross-Ferrers result) do not imply that this product vanishes.

With one sentinel c and uniform c → A, B → c, avoiding directed 4-cycles says exactly that the rows R_a are nested. A 5-cycle then exists iff there are two distinct **nonempty** rows in that chain. Thus on labeled shores of sizes a,b ≥ 1 the exact number of orientations passing both tests is

$$1+(2^a-1)(2^b-1).$$

The all-zero block contributes one. Otherwise choose nonempty row support and a common nonempty column set, so the 1-entries form one rectangle. The smallest counterexample to the implication from four-slot to five-slot safety has shores (2,2,1) and a 2×2 block with exactly three 1-entries. It gives four possible labeled counterexamples when the sentinel orientation is fixed. Direct arithmetic replay for these shores used p=31,37,7 and magnitudes {1,6},{1,6},{1}: among the 16 blocks, 14 pass four slots and ten pass both.

For (2,2,2), exact enumeration of the 4,096 preference graphs reproduces the published 1,180 four-slot survivors. Of those, **1,012** also pass five slots. The other 168 break down as 96 with one directed 5-cycle and 72 with two. All counts are before axis sign choices. Choosing H=5 and primes 31,37,41 makes the arithmetic comparison exact.

## Replay (graph count and independent marked formula)

```js
const P = [0,0,1,1,2,2], pairs = [];
for (let i=0;i<6;i++) for (let j=i+1;j<6;j++)
  if (P[i]!==P[j]) pairs.push([i,j]);
function allCycles(k) {
  const out=[];
  function walk(a) {
    if (a.length===k) { if (P[a.at(-1)]!==P[a[0]]) out.push(a); return; }
    for (let v=a.length?a[0]+1:0;v<6;v++)
      if (!a.includes(v)&&(!a.length||P[v]!==P[a.at(-1)])) walk([...a,v]);
  }
  walk([]); return out;
}
const C4=allCycles(4), C5=allCycles(5), hist={};
for (let mask=0;mask<1<<pairs.length;mask++) {
  const E=Array(6).fill(0);
  pairs.forEach(([a,b],i)=>{if(mask>>i&1) E[a]|=1<<b; else E[b]|=1<<a;});
  const edge=(a,b)=>!!(E[a]>>b&1);
  const count=C=>C.filter(a=>a.every((u,i)=>edge(u,a[(i+1)%a.length]))).length;
  let marked=0;
  for(let c=0;c<6;c++) for(let i=0;i<3;i++) if(i!==P[c]) {
    const j=3-i-P[c];
    for(let a=i*2;a<i*2+2;a++) if(edge(c,a))
      for(let b=j*2;b<j*2+2;b++) if(edge(a,b)&&edge(b,a^1))
        for(let bb=j*2;bb<j*2+2;bb++) if(edge(a^1,bb)&&edge(bb,c)) marked++;
  }
  if(marked!==count(C5)) throw Error('marked count');
  if(!count(C4)) hist[marked]=(hist[marked]||0)+1;
}
if(hist[0]!==1012||hist[1]!==96||hist[2]!==72) throw Error('census');
console.log(hist);
```
