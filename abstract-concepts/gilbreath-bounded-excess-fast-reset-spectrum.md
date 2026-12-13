# Bounded-excess fastest resets separate into fixed-boundary cooling and a finite wheel

Start with the [forced valuations and third span](https://github.com/eliottcassidy2000/math/blob/1f14e05ad1058bea424d060689e4cf0ffd379481/research/gilbreath_third_wheel_admissible_fast_reset_span_20261213.md), the [fixed-tail wheel theorem](https://github.com/eliottcassidy2000/math/commit/870dcf363b983fb5df68b0da3d53bf1c07d72a16), and the [binary-driver cooling transport](https://github.com/eliottcassidy2000/math/commit/e5e732db07d57a93bf7cbc533ef6d8a76995f12a). Here the interface is constant and the clock is paid by the explicit dyadic prefix length, not by a probabilistic assumption.

**Theorem.** For any fixed raw excess budget E above the minimum span 2Q−2 at cap Q=2^k, the complete list of admissible fastest-reset tails is eventually a fixed finite list. One can compute both the list and a certified starting exponent. In particular the **fourth** wheel-admissible fastest span is **2Q+34 for every k≥13**. It has exactly four possible tails, written as half-gaps following the unchanged powers through 8:
```
(12,10,3), (4,18,3), (4,6,15), (4,2,19).
```
The same span is only fifth at k=11 and k=12: the extra span there is 2Q+26. At large k, even the order of the small spans can change while the underlying integer folds remain valid.

## Integer part: every fixed valuation tail eventually realizes the driver

Forced valuations make each half-gap, numbered i from the right starting at zero, equal to (1+2c_i)2^i, c_i≥0 integral. Its raw excess is 4∑c_i2^i. Hence the changed suffix length j is at most 1+floor(log₂(E/4)) if E≥4. An unchanged prefix precedes it, ending at C=2^j. After each difference update that prefix is again descending dyadic and its last height is still C, until the prefix disappears. Thus the exceptional suffix evolves under the **same fixed** left input C:
```
(x_1,…,x_j) ↦ (|x_1−C|, |x_2−x_1|,…,|x_j−x_(j−1)|).
```
Its marked valuations v₂(x_i)=j−i are invariant: the higher-valuation parent cannot cancel the low bit. The first coordinate, an odd multiple of C/2, eventually fixes at C/2. In fact successive folds subtract C while above C, and the only possible value below C is C/2. Once fixed, it supplies the constant fold for the second coordinate, which fixes at C/4. Repeat to get the canonical tail. All heights during this process stay bounded by max(C,x_1(0),…,x_j(0)). Let T be the first time the tail is canonical in this autonomous system. If k−j≥T, the actual prefix is long enough: while it exists, its left wall agrees with the prescribed driver, and when it is gone the tail is already canonical. This proves realizability at every sufficiently large k, not only necessity from valuations.

## Wheel part: check a finite saturated subgroup

Normalize the offsets by subtracting the first prime plus 2Q. The unchanged part consists of k−j+1 consecutive negative powers of two; the changed offsets are the fixed integers obtained by starting at −2C and adding the successive raw tail gaps. None of those offsets is zero: each has the original offset's finite 2-adic valuation, since every added raw increment there is divisible by one more power of two.

For an odd prime p where 2 has order h<p−1, covering all p residues is impossible unless p≤2j−1: the j new sites and at most (p−1)/2 unchanged sites cannot otherwise fill the wheel. If h=p−1, the new sites must include zero, so p divides a nonzero changed offset. For this finite candidate bank, once k−j+1≥h for each p, the unchanged prefix presents the entire negative doubling subgroup. Then the union test on those marked offsets is exact.

## Reproducible counts

Fresh enumeration obtains stabilized counts by raw excess 0,4,8,…,128:
```
1,1,0,0,2,0,0,0,0,4,0,0,4,0,0,0,4,0,0,0,0,8,8,0,12,12,0,0,0,0,0,0,0
```
The respective early nonempty raw excesses are 0,4,16,36,48,64,84,88,96,100. The bound k≥64 covers this whole displayed table (conservative). Truncating to raw excess 36 gives k≥14 from the stabilization test, and direct verification at k=13 supplies the claimed threshold. These are exact wheel-admissible shapes, **not** assertions that each occurs on consecutive primes or that a reset reaches the left wall. The small-k test checks all primes ≤k+1 because the tuple has only k+1 sites.

```js
function solve(U){
 const primes=(n)=>{const a=[];for(let p=3;p<=n;p+=2)if(a.every(q=>p%q))a.push(p);return a;};
 const ord=(p)=>{let y=2,d=1;while(y!==1){y=y*2%p;d++}return d;};
 const rows=[];let kBound=0;
 for(let u=0;u<=U;u++){
 let counts=[0,0], examples=[],maxK=0;
 function take(c){
  while(c.length&&c.at(-1)===0)c.pop();
  const j=c.length,C=2**j;
  let x=c.map((v,i)=>(1+2*v)*2**i).reverse(),want=x.map((_,i)=>2**(j-i-1));
  const start=x.slice(); let t=0;
  while(x.some((v,i)=>v!==want[i])){x=x.map((v,i)=>Math.abs(v-(i?x[i-1]:C)));t++; if(t>100000)throw Error("no cooling");}
  let a=-2*C, offs=start.map(v=>a+=2*v);
  const max=Math.max(3,2*j-1,...offs.map(Math.abs)),veto=[];let wp=1;
  for(const p of primes(max)){
   const h=ord(p),div=offs.some(z=>z%p===0);
   if(h===p-1?!div:p>2*j-1)continue;
   wp=Math.max(wp,h);
   let S=new Set(offs.map(z=>((z%p)+p)%p)),y=1;for(let i=0;i<h;i++){S.add(p-y); y=y*2%p;}
   if(S.size===p)veto.push(p);
  }
  const k=Math.max(j+t,j+wp-1);
  kBound=Math.max(kBound,k);maxK=Math.max(maxK,k);
  counts[+!veto.length]++;
  if(!veto.length&&examples.length<8)examples.push({start,t,k,offs});
 }
 function rec(u,i,c){
  if(u===0){take(c.slice());return;}
  let w=2**i;if(w>u)return;
  for(let v=0;v*w<=u;v++) rec(u-v*w,i+1,[...c,v]);
 }
 rec(u,0,[]);rows.push({excess:4*u,counts,maxK,examples});
 }
 return {kBound,rows};
}
function finite(k,U){
 let A=[], row0=Array.from({length:k},(_,i)=>2**(k-1-i));const ps=[];
 for(let p=2;p<=k+1;p++)if(ps.every(q=>p%q))ps.push(p);
 const check=(cs)=>{
  const x=row0.map((b,i)=>b*(1+2*(cs[k-1-i]??0))), d=x.slice();let y=0,S=[0];
  for(const v of x)S.push(y+=2*v);
  if(ps.some(p=>new Set(S.map(v=>v%p)).size===p))return;
  for(let i=0;i<k;i++){if(d[0]!==row0[i])return;for(let j=0;j<k-i-1;j++)d[j]=Math.abs(d[j]-d[j+1]);}
  A.push(x);
 };
 const rec=(u,i,c)=>{if(!u){check(c);return;}const w=2**i;if(i>=k||w>u)return;for(let v=0;v*w<=u;v++)rec(u-v*w,i+1,c.concat(v));};
 let z=[];for(let u=0;u<=U;u++){A=[];rec(u,0,[]);if(A.length)z.push([4*u,A]);}return z;
}
const z=solve(32);
console.log(z.kBound,z.rows.map(o=>o.counts[1]));
const low=solve(9);
console.log(low.kBound, low.rows.at(-1));
for(let k=11;k<=14;k++)console.log(k,finite(k,9).map(([e,a])=>[e,a.length]));
```
