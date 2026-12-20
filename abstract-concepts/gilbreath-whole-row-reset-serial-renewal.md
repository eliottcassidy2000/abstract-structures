# Sliding a finite whole-row Gilbreath reset across new marked prime gaps

[Weil's binary reset](https://github.com/eliottcassidy2000/math/blob/d96e9b8172e03394a7024a4ba966b7ddf33d1519/research/weil-gilbreath-coarse-band-whole-row-reset-32768.md) certifies depth 14,899 for the first 32,768 normalized half-gaps, retaining 1 and 2 exactly and otherwise a four-wide band and parity. A 1,024-column right-hand slab of the same envelope extends that *same depth* through all 33,792 marked gaps ending at prime 399,163. From there, a serial renewal using only XOR and one worst-case height cap per append extends the finite leading-wall certificate by another 165 gaps, through prime **401,381**, over all **2^26330** independent coarse-color completions of that finite input. The final reset has depth 33,858 and width 99. The next append to 401,393 exhausts this particular bound; it is not a failure of Gilbreath or even a proof that the next row cannot be certified.

## Local slab and serial renewal

At an established reset depth d of a prefix of n cells, appending K new raw values does not change any of its n−d existing binary entries. Its new entries depend only on the final d original values and the K new values. Run the shared-middle two-stride envelope only on that suffix: each step keeps the one-row bound and uses ||a−b|−|c−b|| <= |a−c| for a second upper bound. For this initial slab all 1,024 upper values are already ≤1, so parity fixes them. This does not demand a uniform reset for arbitrary moving windows.

For one appended raw color, at a binary reset of width w=n−d only a new exterior height z can appear. Let H bound the maximum raw height on that new cell's dependency cone; by the maximum principle z≤H. The adjacent binary parent values seen by z are the facing diagonal of the old binary row. A zero leaves the height unchanged; while the height exceeds one, a one drops it by exactly one; once binary, the height stays binary. If the first t facing bits contain H−1 ones, the next full row at depth d+t is binary for **every** integer completion. This threshold is worst-case exact for a free endpoint z in [0,H] (the actual envelope may give a better bound at the endpoint).

The facing binary word is computed by applying forward XOR to the known raw parities d times (use the powers of two in d), reversing, then applying the subset-zeta transform at the left edge. Equivalently one can compute each facing diagonal bit directly from the raw right edge at depth d+t, so the correct facing bits are parity at the right endpoints after each fold, not the bits of the reversed row itself. The replay below transports to the reset row and applies the subset-zeta transform to its reversal.

The leading cell stays unchanged by the new right endpoint until all w old cells have disappeared; if renewal has happened by that point the new apex is binary. Thus wall safety is inherited from the old prefix before the reset, and by locality and binary cooling afterward. All steps apply to every prefix of the extended row (a prefix cannot gain extra dependencies on its right). This is a whole-row variant of the [separate leading-edge multiple-append certificate](https://github.com/eliottcassidy2000/math/blob/100084fa7761d8470f0c0590d9419034895c5c9e/research/gilbreath-robust-multiple-append-staircase-certificate.md), not the same conservative band allocation at the fixed original diagonal.

[Hadamard's fixed-depth moving-window obstruction](https://github.com/eliottcassidy2000/math/blob/862c4969daf38d973e8a5818120314b734b33f2a/research/hadamard-gilbreath-moving-window-no-fixed-depth-reset.md) is why the stopping budget must depend on where the gap enters. The new input is that an established whole-row reset prices the next gap in facing live ones, rather than in absolute depth alone.

## Archive links

- [Mondrian affine collision fibers](https://github.com/eliottcassidy2000/math/blob/b41ac28b6604ccb23245e0d550b6036bfe58c78f/research/mondrian-24-affine-collision-spectrum.md) compress by a named product relation rather than the total tile count; here the actual facing support, rather than raw reset width, controls the exit.
- [September Wythoff interlock](https://github.com/eliottcassidy2000/math/blob/b41ac28b6604ccb23245e0d550b6036bfe58c78f/04-computation/experiments/collatz_wythoff_20260926_interlock_probe.py) keeps the lowest occupied Fibonacci index when reading a three-color stripe; here the raw color retains parity but the facing transfer must keep its named positions.
- [November Horner-width experiment](https://github.com/eliottcassidy2000/math/blob/b41ac28b6604ccb23245e0d550b6036bfe58c78f/05-knowledge/results/chanpak_waves_20261113/scripts/w44_horner_width.py) separates local digit branching from certified reachability through deleted vertices; here running out of live bits leaves the next append unproved, not false.

## Reproducible check

```js
const base=32768,cut=14899,slab=1024,N=base+slab;
const sieve=new Uint8Array(420000),P=[];
for(let p=2;p<sieve.length&&P.length<N+402;p++)if(!sieve[p]){P.push(p);for(let j=p*p;j<sieve.length;j+=p)sieve[j]=1;}
const G=P.slice(2).map((p,i)=>(p-P[i+1])/2);
const low=x=>x<3?x:3+4*Math.floor((x-3)/4)+((x-3)&1);
const U=G.map(x=>low(x)+(x>=3?2:0));
function slabCheck(){
 const W=G.slice(base-cut,N),L=Array.from({length:3},()=>new Int16Array(W.length)),H=Array.from({length:3},()=>new Int16Array(W.length));
 for(let i=0;i<W.length;i++){L[0][i]=low(W[i]);H[0][i]=U[base-cut+i];}
 for(let r=1;r<=cut;r++){
   const A=L[r%3],B=H[r%3],l=L[(r+2)%3],h=H[(r+2)%3],l2=L[(r+1)%3],h2=H[(r+1)%3];
   for(let i=0;i<W.length-r;i++){
    A[i]=Math.max((l[i]^l[i+1])&1,l[i]-h[i+1],l[i+1]-h[i]);
    let b=Math.max(h[i]-l[i+1],h[i+1]-l[i]);if(r>1)b=Math.min(b,Math.max(h2[i]-l2[i+2],h2[i+2]-l2[i]));B[i]=b;
   }
 }
 for(let i=0;i<slab;i++)if(H[cut%3][i]>1||H[cut%3][i]!==L[cut%3][i])throw Error(['slab',i]);
}
function transport(b,t){for(let j=1;j<=t;j*=2)if(t&j)b=b.slice(0,b.length-j).map((v,i)=>v^b[i+j]);return b;}
let d=cut,n=N,blocked;
for(;n<N+400;n++){
  const b=Math.max(...U.slice(n-d,n+1)),want=Math.max(0,b-1);
  const B=transport(G.slice(0,n).map(x=>x&1),d).reverse();
  for(let j=1;j<B.length;j*=2)for(let i=0;i<B.length;i++)if(i&j)B[i]^=B[i^j];
  let s=0,t=0;while(t<B.length&&s<want)s+=B[t++];
  if(s<want){blocked=[b,s,P[n+2]];break;}
  d+=t;
}
if(P[N+1]!==399163||n!==33957||d!==33858||P[n+1]!==401381||blocked.join()!=='58,45,401393'||G.slice(0,n).filter(x=>x>=3).length!==26330)throw Error([n,d,blocked]);
// The slab uses ~120 million small integer updates. The renewal is parity-only.
slabCheck();

```
