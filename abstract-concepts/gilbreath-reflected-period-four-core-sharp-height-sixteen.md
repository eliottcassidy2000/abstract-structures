# A genuinely four-periodic reflected Gilbreath core needs height sixteen

The [reflected flag has an exact terminal height-16 lift](https://github.com/eliottcassidy2000/abstract-structures/blob/65a5289c770882f076c312a4a0eadee667596666/abstract-concepts/gilbreath-exact-00100-reflected-bounded-sixteen.md). To separate the temporal closure from the terminal patch, consider a full half-line of nonnegative integer entries, in **four** time phases with no odd downward differences. Taking adjacent absolute differences sends phase t to phase t−1 (modulo four). The first three bits at these phases are the left-lineage pattern 001,111,101,011, and all later bits are even.

**Exact cyclic core result:** the minimum cap is 16. At cap 16, the first three **integer** columns are uniquely forced, in the stated absolute phase. This is a finite-state proof of a period-four obstruction, not an exclusion of cap 14 or 15 for arbitrary aperiodic histories or periods larger than four. A genuine terminal flag is not part of a purely periodic core, since it would recur; it still needs a transient.

## Time columns and a certificate

Write a depth column as (v=(v_0,v_1,v_2,v_3)). The next space column (w) must satisfy (w_t=v_tpm v_{t-1}), with the plus sign forced if (v_{t-1}) is odd, cyclically. For the even tail divide values by two. This gives a finite directed graph on the four-tuples in ([0,\lfloor B/2\rfloor]). Iteratively delete vertices with no surviving successors. The remaining states are exactly those admitting an infinite tail; one can follow a remaining successor forever, and an infinite path never enters a deleted state. Now test the first three columns with their prescribed parity patterns and the forced odd-rise rule before handing off to this tail graph.

At cap 15 there are 464 surviving even tail states but no compatible start. At 16 there are 669 and exactly one compatible first-three-column clock:
```
(0,1,1,0), (0,1,2,1), (1,1,3,3).
```
One continuation is
```
(4,2,4,6), (10,6,6,10), (0,16,0,16), (16,16,16,16), (0,0,0,0), …
```
These columns are the periodic part of the reflected construction, now shown to use the smallest possible cap within this model. Smaller caps are excluded by monotonicity from 15.

```js
function certificate(B){
 const n=Math.floor(B/2)+1, p=[1,n,n*n,n**3];
 const code=x=>x.reduce((y,z,j)=>y+z*p[j],0);
 function successors(v,cap,oddRise){
  let out=new Map();
  for(let s=0;s<16;s++){
   const w=v.map((x,j)=>{
    const y=v[(j+3)%4];
    return x+((oddRise&&(y&1))||(s>>j&1)?1:-1)*y;
   });
   if(w.every(x=>x>=0&&x<=cap))out.set(w.join(),w);
  }
  return [...out.values()];
 }
 const G=Array.from({length:n**4},(_,j)=>successors(p.map(a=>Math.floor(j/a)%n),n-1,false).map(code));
 const S=new Set(G.keys());
 while(true){
  const dead=[...S].filter(j=>!G[j].some(k=>S.has(k)));
  if(!dead.length)break;
  for(const j of dead)S.delete(j);
 }
 const answers=[];
 for(let a=0;a<=B;a+=2)for(let b=1;b<=B;b+=2)
 for(let c=1;c<=B;c+=2)for(let d=0;d<=B;d+=2){
  const u=[a,b,c,d];
  for(const v of successors(u,B,true)){
   if(v.some((x,j)=>(x&1)!==(j&1)))continue;
   for(const w of successors(v,B,true)){
    if(w.some(x=>!(x&1)))continue;
    for(const z of successors(w,B,true))
      if(S.has(code(z.map(x=>x/2))))answers.push([u,v,w]);
   }
  }
 }
 return [S.size,answers];
}
const a=certificate(15), b=certificate(16);
if(a[0]!==464||a[1].length||JSON.stringify(b)!=="[669,[[[0,1,1,0],[0,1,2,1],[1,1,3,3]]]]")
 throw Error("core obstruction not reproduced");
```

This proof is about the integer lift of a reflected Rule 90 clock. It provides no condition on whether consecutive-prime gaps acquire that clock.
