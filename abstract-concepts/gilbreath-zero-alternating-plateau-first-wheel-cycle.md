# First wheel cycle on the zero-alternating Gilbreath rail

The [high depth-two plateau bound](./gilbreath-depth-two-plateau-prime-wheel-cap30.md) retains one phase bit: with half-gaps in [1,H] and constant second difference c≥H/2, the first row alternates heights a and a+c. This card isolates the subcase a=0. Here a small-prime sieve genuinely loses uniformity at a sharp cap, and the next prime's repair can be priced exactly.

**Theorem.** Let W≥15 be a square-free product of odd primes containing 3. Ask for an infinite half-gap word with constant second difference c≥H/2, alternating first differences 0,c, and endpoints avoiding 0 modulo every prime dividing W. The least possible cap is
```
H_min(W) = W − 3 floor(W/9).
```
In particular, for 3×5×7 the first cap is **72**, uniquely using half-gaps 33,33,72,72 repeated up to rotation. The resulting second row is constant 39. For 3×5×7×11 the first cap jumps to **771**. These are limits of a local sieve, not infinite prime examples.

**Reduction.** Equal-neighbor pairs are forced by each zero. The first move of magnitude c connects a lower height h and an upper height h+c; it cannot then continue in the same direction the next time because 2c≥H and the half-gaps are positive. Thus the word is periodic with four gaps h,h,h+c,h+c. Minimal cap for these heights is H=h+c, and the high condition is equivalent to h≤c. In original prime units each period advances 4(2h+c), and the within-period offsets are 0,2h,4h,6h+2c. Unless an odd prime p divides 2h+c, complete periods visit every residue mod p. If it divides this quantity, the within-period residues become 0,2h,4h,2h. For p≥5 there are at most three and a start can avoid them; for p=3 avoidance is possible exactly when 3 divides h. All start conditions then combine by the Chinese remainder theorem.

Write L=2h+c=kW. The cap is L−h and h≤L/3. It is minimized for fixed k by the largest positive multiple of 3 at most L/3, namely 3 floor(L/9); the resulting cap strictly increases with k. For W=3, k=1,2 have no positive h satisfying the conditions. **Exception:** the displayed general formula therefore applies for W≥15; for W=3 alone the first cap is 6, using h=c=3. At W=105 the minimizer is h=33,c=39.

**The next prime prices this exact cycle.** For the cap-72 word, 11 does not divide the period advance 420. The latest valid window among all starts and rotations has **19 half-gaps**, so 11 excludes its 20th. The corresponding maxima at the four phases of (33,33,72,72) are 19,18,17,19. This combines with the old wheel by CRT, so the 19 is exact for this word in the extended wheel. It is not a ceiling on other cap-72 words. Replay:
```js
const g=[33,33,72,72], v=[0];
for(let j=0;j<100;j++)v.push(v.at(-1)+2*g[j%4]);
const cut=g.map((_,s)=>Math.max(...Array.from({length:11},(_,r)=>
  v.findIndex((_,j)=>((r+v[j+s]-v[s])%11)===0)))-1);
if(cut.join()!=="19,18,17,19")throw Error("11-wheel");
```

**Archive connection.** The [phase-bearing Pascal strip](./gilbreath-dyadic-stride-drive-exact-crossing-decoder.md) separates phase from period. Here the phase shifts the exact next-prime cutoff even though the period advance is fixed, and a CRT bit never substitutes for the underlying primality/adjacency conditions. For positive lower first-row height a, two half-gap moves have displacement of magnitude c or c+2a. With c≥H/2 these move between lower and upper halves; every four moves have displacement 0 or ±2a. Keeping that stride lattice might allow a similarly cheap cycle analysis beyond the zero rail.


## The full two-height 3×5×7 wheel also first cycles at cap 72

An exhaustive finite-state check allowing *all* lower heights a shows there is no cycle at any cap H<72 in the high range c≥ceil(H/2). At H=72 there are exactly two parameter pairs that admit cycles, (a,c)=(0,39) and (1,37). For the positive rail a literal repeated half-gap word is (71,33,34,72), with first differences (38,1,38,1) cyclically. Its prime-step period is again 420. On adding 11, its four phases permit respectively 18,21,20,19 gaps, so this named repetition lasts at most 21 gaps. This does not give a 3×5×7×11 bound for all positive-height words.

At H=71 the longest wheel-admissible word has 40 gaps. The bound refers to that cap and the active high range; raising H changes the lower cutoff on c, so monotonicity in H cannot replace the all-cap test.

For replay below, a state is (r,h,s), with r the current prime residue, h the half-gap being used, and s the phase of the magnitude for the next gap change. A transition first checks the endpoint r+2h, then takes h±(a+sc) and toggles s. The initial state is freely chosen among all r coprime to the wheel. A repeated state on the current recursion stack is exactly a repeatable word; otherwise cache the length of the longest extension.

```js
function firstCycle(P,Hmin,Hmax){
 const W=P.reduce((a,b)=>a*b,1), R=Uint8Array.from({length:W},(_,r)=>P.every(p=>r%p));
 let values=[];
 for(let H=Hmin;H<=Hmax;H++){
 let loops=[], B=new Int16Array(2*(H+1)*W), se=[], max=0; 
 for(let c=Math.ceil(H/2);c<H;c++)for(let a=0;a+c<H;a++){
 B.fill(-2);let wit=null;
 function f(r,h,s){
  const i=(s*(H+1)+h)*W+r,v=(r+2*h)%W;
  if(!R[v])return 0;
  if(B[i]===-1){wit=se.slice(se.findIndex(x=>x[0]===i)).map(x=>x.slice(1));return Infinity}
  if(B[i]>=0)return B[i];
  B[i]=-1;se.push([i,r,h,s]);let k=1; const D=a+(s?c:0);
  const g=h-D,j=h+D;
  if(g>=1)k=Math.max(k,1+f(v,g,1-s));
  if(k!==Infinity&&D&&j<=H)k=Math.max(k,1+f(v,j,1-s));
  se.pop();if(k!==Infinity)B[i]=k;return k;
 }
 let m=0;
 for(let h=1;h<=H&&m!==Infinity;h++)for(let r=0;r<W&&m!==Infinity;r++)if(R[r])for(let s=0;s<=1&&m!==Infinity;s++)m=Math.max(m,f(r,h,s));
 if(m===Infinity)loops.push({a,c,wit});else max=Math.max(max,m);
 }
 values.push([H,max,loops]);if(loops.length)break;
 }
 return values;
}
const z=firstCycle([3,5,7],2,72);
if(z.length!==71||z.at(-2)[1]!==40||z.at(-1)[0]!==72||
 z.at(-1)[2].map(x=>x.a+":"+x.c).join()!=="1:37,0:39")throw Error("cycle bracket");
const g1=[71,33,34,72], p1=[0];
for(let j=0;j<100;j++)p1.push(p1.at(-1)+2*g1[j%4]);
const a1=g1.map((_,s)=>Math.max(...Array.from({length:11},(_,r)=>
  p1.findIndex((_,j)=>((r+p1[j+s]-p1[s])%11)===0)))-1);
if(a1.join()!=="18,21,20,19")throw Error("second 11-wheel");
```
