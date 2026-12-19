# The six-prime return wheel has sharp deep window seven

For the three uniform-return skew clocks II, IP, PP, divide out the forced factors locally: first the common 49, and at 3 also the respective extra factors 1,9,81. This is the normalization used in [Hardy's 3–5–7 wheel](https://github.com/eliottcassidy2000/math/blob/5f2e51814eb1ff06da8e32176fc2b08a3892dd7e/research/hardy-chan-pak-357-sharp-joint-avoidance-all-depths.md). A time is bad if at least one normalized read vanishes at one of the tested prime powers.

**Exact result.** At any six precisions componentwise at least (3,6,4,3,2,3) for primes (3,5,7,31,37,67), respectively, seven consecutive times always contain a time at which all eighteen tests are nonzero; six is not enough. The same lower witness lifts at every choice of higher precisions. This is an avoidance statement at six primes, not primality of a return count.

## Upper bound

At the six base precisions the respective zero-support sizes are 2,25,23,31,48,60. Within the support for a single prime, none has two occupied times separated by a positive distance from 1 through 6 modulo its period. The appended replay checks the exact supports by lifting, not by scanning the joint wheel. Any higher-precision zero is also a base-precision zero, so each prime covers at most one of seven consecutive times. Six primes cannot cover all seven slots.

## Lower bound that survives every lift

Time index zero is the common initial clock vector (return length 2). In the table a root at t covers offset d of a putative start n=t−d. A period L need only be a valid period of the zero predicate. The last column is the normalized nonzero slope, computed as the first read of ((C^L−cI)/p^k) C^t x, mod p, with c the (0,0) entry of C^L chosen mod p^(k+1). The replay separately verifies C^L≡cI mod p^k.

| p | k | L | d | clock | t | n mod L | slope |
|---:|---:|---:|---:|:---|---:|---:|---:|
| 67 | 3 | 6818791 | 0 | II | 1687881 | 1687881 | 14 |
| 7 | 4 | 5488 | 1 | PP | 5418 | 5417 | 1 |
| 5 | 6 | 96875 | 2 | PP | 63266 | 63264 | 3 |
| 31 | 3 | 318091 | 3 | II | 126507 | 126504 | 28 |
| 3 | 3 | 39 | 4 | IP | 28 | 24 | 1 |
| 37 | 2 | 17353 | 5 | PP | 9335 | 9330 | 5 |

Dividing C^L by the unit c gives a matrix I+p^k D. Its binomial interpolation, followed by division of the read by p^k, has a unit linear coefficient modulo p and all nonlinear coefficients vanish modulo p (here k≥2). Thus one digit at a time gives a root at every higher precision, preserving t mod L. Every higher period used is the base L multiplied by a power of its own prime. All pairwise gcds are already saturated at the depths in the table, since every factor in another prime's fixed base period is already included to its full exponent. The six nontrivial edges are (67,37):469; (67,7):49; (67,31):31; (67,5):31; (37,7):7; (31,5):31. The displayed starts match along all of them. The [marked CRT test](https://github.com/eliottcassidy2000/abstract-structures/blob/a58606866906c5059dc7bf96f283fbd2d4dbfb5a/concepts/period-vs-cokernel/shared-index-digit-clock-joins.md) therefore produces one integer start for every choice of depths. No assumption of independence is used.

## Replay

```js
function supports(p,K){
const mul=(A,B,q)=>A.map(r=>r.map((_,j)=>r.reduce((s,x,i)=>s+x*B[i][j],0n)%q));
const C=[[0n,1n,0n],[0n,0n,1n],[1n,1n,1n]], unit=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]];
const pw=(n,q)=>{let a=unit,b=C;while(n){if(n%2)a=mul(a,b,q);b=mul(b,b,q);n=Math.floor(n/2)}return a};
const V=[[81281n,9163n,1033n],[95481n,10815n,1225n],[190337n,21555n,2441n]];
let L=p===3?13:p===5?31:p===7?16:p===31?331:p===37?469:1519, Q=BigInt(p),prev=Array.from({length:L},(_,i)=>({i,h:0}));const out=[];
for(let k=1;k<=K;k++){
const next=[];
for(const {i} of prev){const r=pw(i,Q)[0];let mask=0;for(let j=0;j<3;j++){const z=r.reduce((s,c,k)=>s+c*V[k][j],0n);if(z%Q===0n)mask|=1<<j}if(mask)next.push({i,mask});}
out.push({k,L,roots:next});
const grow=!(p===3&&k===1);
prev=next.flatMap(({i})=>Array.from({length:grow?p:1},(_,j)=>({i:i+j*L})));if(grow)L*=p;Q*=BigInt(p);
}
return out;
}

const cert=[
 [67,3,6818791,0,0,1687881,14,60],
 [7,4,5488,1,2,5418,1,23],
 [5,6,96875,2,2,63266,3,25],
 [31,3,318091,3,0,126507,28,31],
 [3,3,39,4,1,28,1,2],
 [37,2,17353,5,2,9335,5,48]
];
const mul=(A,B,q)=>A.map(r=>r.map((_,j)=>r.reduce((s,x,i)=>s+x*B[i][j],0n)%q));
const C=[[0n,1n,0n],[0n,0n,1n],[1n,1n,1n]], I=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]];
const V=[[81281n,9163n,1033n],[95481n,10815n,1225n],[190337n,21555n,2441n]];
function pw(n,q){let a=I,b=C;for(;n;n=Math.floor(n/2)){if(n%2)a=mul(a,b,q);b=mul(b,b,q);}return a;}
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(const [p,k,L,d,j,t,s,N] of cert){
 const all=supports(p,k), r=all.at(-1), roots=new Set(r.roots.map(x=>x.i));
 if(r.L!==L||roots.size!==N||r.roots.some(({i})=>[1,2,3,4,5,6].some(h=>roots.has((i+h)%L))))throw Error("support "+p);
 for(const w of all){
  const Q=BigInt(p)**BigInt(w.k), A=pw(w.L,Q);
  if(!A[0][0]||A.some((v,i)=>v.some((x,j)=>x!==(i===j?A[0][0]:0n))))throw Error("period "+p);
 }
 const P=BigInt(p), Q=P**BigInt(k), A=pw(L,Q*P), scalar=A[0][0], F=mul(pw(t,Q*P),V,Q*P);
 const E=A.map((row,i)=>row.map((x,l)=>(x-(i===l?scalar:0n))/Q));
 const z=mul(E,F,P)[0][j];
 if(F[0][j]%Q!==0n || ((z+P)%P)!==BigInt(s))throw Error("slope "+p);
 for(const [p2,,L2,d2,,t2] of cert)if(p2!==p&&(t-d-t2+d2)%gcd(L,L2)!==0)throw Error("CRT");
}
```

## Exactly 1432 maximal bad runs per common period, at all these depths

At base precision every zero phase has only one label. At 3,31,37,67 all occupied phases have the unit normalized slope used above. At 5 there are 15 regular phases and two parent classes modulo L/5 giving five phases each; the parents are 4648 and 10910. At 7 there are nine regular phases and two parent classes modulo L/7 giving seven phases each: 176 and 416. At each parent, normalize C^(L/p) by its scalar coordinate. It is the identity modulo p^(k−1); the actual read at the parent and its linear coefficient along this stride are both divisible by p^k, with normalized linear coefficient a unit. The higher binomial terms are divisible by p^(k+1), since k≥4 in these two cases. Thus each parent has exactly one simple p-adic root in the shorter-stride parameter, and supplies exactly p residues per stated full period at every higher depth. The shared CRT digits are already fixed by the parent (31 at 5, 49 at 7). Consequently every clock's count in each relevant shared residue stays constant.

In a six-slot bad run every prime covers exactly one slot and the six occupied slots are distinct. After choosing the 67 root and its slot, the five other phases can be counted independently, subject to their different slots: every other shared label of those clocks also divides 67's period, and is therefore already fixed. Sum over the leaf slot assignments. By the slot occupied by 67, the counts are 188,412,130,86,182,434, totaling 1432. No start is counted twice because the assigning permutation is unique. This count is per common period, not per arbitrary padded multiple.

```js
// Append to the preceding replay.
const banks=cert.map(([p,k])=>supports(p,k).at(-1)), middle=banks[0];
const residues=(x,m)=>(x%m+m)%m;
const leaves=banks.slice(1).map(a=>{
 const m=gcd(a.L,middle.L),f=Array(m).fill(0);
 for(const r of a.roots) f[r.i%m]++;
 return {m,f};
});
const parentExpect={7:"176,416",5:"4648,10910"};
for(const [a,[p,k,L]] of cert.entries()){
 const P=BigInt(p),Q=P**BigInt(k),q=P*Q,seen=new Set();
 const {roots}=banks[a], marks=new Map(roots.map(r=>[r.i,r.mask]));
 function slope(h,i,j){
  const A=pw(h,q), X=mul(pw(i,q),V,q), c=A[0][0];
  return ((mul(A,X,q)[0][j]-c*X[0][j])%q+q)%q;
 }
 for(const {i,mask} of roots){
  const j=Math.log2(mask);
  if(!Number.isInteger(j))throw Error("overlap");
  if(slope(L,i,j))continue;
  if(!parentExpect[p])throw Error("unexpected singular root");
  const H=L/p, z=i%H; seen.add(z);
  const d=slope(H,z,j);
  if(d===0n||d%Q)throw Error("parent slope");
  for(let h=0;h<p;h++)if(marks.get(z+h*H)!==mask)throw Error("parent fibre");
 }
 if([...seen].sort((a,b)=>a-b).join()!==(parentExpect[p]??""))throw Error("parents");
}
const count=Array(6).fill(0);
for(let center=0;center<6;center++)for(const {i} of middle.roots){
 function go(j,used,n){
  if(j===leaves.length){count[center]+=n;return;}
  const {m,f}=leaves[j];
  for(let slot=0;slot<6;slot++)if(!(used>>slot&1)){
   const c=f[residues(i-center+slot,m)];
   if(c)go(j+1,used|1<<slot,n*c);
  }
 }
 go(0,1<<center,1);
}
if(count.join()!=="188,412,130,86,182,434")throw Error(count);
```
