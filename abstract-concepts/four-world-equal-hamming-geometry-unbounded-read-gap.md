# Identical Hamming geometry can hide an unbounded read-cost difference

The [seven-flag counterexample](https://github.com/eliottcassidy2000/math/blob/efb452898550ec82a1a382c1e3c646a66f63bd3b/research/gilbreath-partial-sharing-equal-hamming-metric-different-read-cost.md) is not an isolated one-error effect. For every positive lie budget t, there are **t+1 named banks with the same four-world Hamming matrix, the same number of physical flags, and consecutive distinct fixed read costs**. Across the extreme banks the adaptive gap is at least t+1. This is an abstract loss-flag model, not an identification of primes with the flags.

The four worlds are the all-zero baseline and three rival words. Identify whether the world is baseline or a rival, without needing to name the rival. A flag is specified by the subset of rivals on which it is 1, retaining the distinct multiplicity of each physical flag. For 0≤s≤t, use:
```
shared by all three rivals: s flags
each individual rival:      s+1 flags
each pair of rivals:        t−s flags
constant zero:              t−s flags
```
Every bank has 4t+3 physical flags. Every baseline-to-rival distance is 2t+1 and every rival-to-rival distance is 2t+2. Each rival has exactly the requisite 2t+1 distinguishing flags, so every one of its flags must occur in a correct fixed bank. This makes the fixed cost exactly **3t+3+s**. In the s=t endpoint, the [sunflower feedback theorem](https://github.com/eliottcassidy2000/math/blob/0f6841ffb470bff853636ee1ef54ba03bbcde063/research/weil-centered-sunflower-lie-game-exact-read-cost.md) gives the same cost 4t+3 even with feedback.

At the s=0 endpoint, first read the 3t pair flags. Let h be the number of ones seen. If h>t the baseline fails; if h<t every rival already disagrees at more than t pair positions. For h=t, a surviving rival must contain every reported one. A pair flag belongs to only two rivals, so at most two remain. Read their singleton flags, in parallel if desired. Candidates have spent all their lies, and their singleton answers decide against the baseline. This gives **3t+2 in two batches**, one below the minimum fixed cost. The resulting adaptive gap from the other endpoint is at least t+1. Exact minimax replay confirms equality at the s=0 endpoint for t≤6; no all-t lower bound at that endpoint is needed for the gap.

## Why a single hidden parameter produces the entire family

In general for four binary worlds, complement each coordinate to put its baseline at zero. The six Hamming distances and the common physical length determine every Fourier coefficient of the flag-multiplicity function on {0,1}³ except its order-three parity coefficient. Indeed the three baseline distances give the singleton characters, and the three pair distances give the pair characters. Inverting the cube transform, every isometric trade therefore adds an equal amount to the four even subset types and subtracts it from the four odd types, or vice versa. The constant flags matter if physical length is fixed. The family above traverses that one hidden direction one integer at a time; pair scores simply cannot price it.

More generally if there are s shared flags, b flags at each pair and a at each singleton, let h=max(0,2t+1−s). If a+2b+s≥2t+1, the exact fixed cost is
```
min(s,2t+1) + max(ceil(3h/2), 3h−3b).
```
Take as many shared flags as useful, then each rival needs h more hits. A pair can cover two and there are only 3b pairs. If 2b≤h, use all pair flags and complete by singletons. Otherwise choose around h/2 from each pair, rounding up two of the three choices when h is odd; this makes every degree at least h. These attain both branches of the lower bound. Using fewer shared flags cannot lower the formula.

```js
const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
function solve(a,b,s,t){
 const N=[a,a,b,a,b,b,s].map(x=>Math.min(x,2*t+2));
 const memo=new Map();const start=Array(4).fill(0);
 function go(v,R,k){
  if(v[0]>t||v.slice(1).every(d=>d>t))return true;if(!k)return false;
  const key=v.join("")+"/"+R.join()+"/"+k;if(memo.has(key))return memo.get(key);
  for(let j=0;j<7;j++)if(R[j]){
   R[j]--;const q=j+1;
   for(let i=0;i<4;i++)v[i]+=(q>>(i-1))&1;
   const u=go(v,R,k-1);
   for(let i=0;i<4;i++)v[i]-=(q>>(i-1))&1;
   if(u){for(let i=0;i<4;i++)v[i]+=1-((q>>(i-1))&1);
   const y=go(v,R,k-1);
   for(let i=0;i<4;i++)v[i]-=1-((q>>(i-1))&1);
   if(y){R[j]++;memo.set(key,true);return true;}}
   R[j]++;
  }
  memo.set(key,false);return false;
 }
 const L=2*t+1,h=Math.max(0,L-s);
 if(a+2*b+s<L)return null;let d=L;while(!go(start,N,d))d++;
 const fixed=Math.min(L,s)+Math.max(Math.ceil(3*h/2),3*h-3*b);
 return [d,fixed];
}
for(let t=1;t<=6;t++){
 if(solve(t+1,0,t,t).join()!==[4*t+3,4*t+3].join()||
    solve(1,t,0,t).join()!==[3*t+2,3*t+3].join())throw Error(t);
}
```
