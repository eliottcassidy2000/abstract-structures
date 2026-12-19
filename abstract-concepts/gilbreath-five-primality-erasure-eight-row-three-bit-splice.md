# Three startup bits do not carry over to the five-primality-site erasure model

The three isolated bits at (append,depth) = (19,10), (23,11), (29,13), with respective bit weights 2,2,4, [repair eight supplied off-wall rows for the clean banks](https://github.com/eliottcassidy2000/math/blob/5695511095d6c09910163c0a72082214424508c0/research/riemann-gilbreath-eight-color-rows-three-shared-bits.md). They do **not** repair the [five-primality-test bank](https://github.com/eliottcassidy2000/math/blob/e1d71871a9fbee533087da05c9b591a2dc8b9732/research/fermat-gilbreath-five-primality-sites-one-erasure.md) against one erasure. This is an exact splice, not just an unextended prefix or a search failure.

Use cap 36, start 3, the measured mod-8 source classes and mod-8 off-wall colors at depths 1–8, and the three extra bits above. The following incompatible tape begins with half-gaps 1,17 and already gives wall height 16 at depth 1. It passes each of the four actual primality checks at cuts 8,14,16,19 with prime marks 349,613,701,809. Its erased cut 17 has mark 771. At append 84 its retained integer right diagonal through depth 83 equals the actual one. The exact true suffix can be appended, preserving all later observations in the specified model; the original wall failure cannot be undone. The tape is a candidate in the supplied observation model, not an asserted tape of consecutive primes.

This excludes this particular set of three bits for the erasure bank, not every three-bit choice. For contrast, [nine full rows plus the single bit at append 29](https://github.com/eliottcassidy2000/math/blob/435d18dd223415fcd06dba0e03b77d2c15d8f993/research/gilbreath-four-site-wheel-nine-color-rows-full-reset.md#one-extra-bit-reduces-the-site-budget-and-protects-the-erasure-bank) work under every deletion; an independent scan retaining the exact mark and historical wall flag confirms that. In that scan the last bad history, with starter (1,1,2) also required, is gone by append 37 for each deletion. The failure below explains why a known clean startup repair should not be reused as if it were an erasure proof.

## Standalone witness replay

```js
const w=[1,17,26,25,34,17,26,27,9,35,26,9,18,35,35,9,35,18,1,27,18,35,36,10,1,18,17,26,31,18,19,9,29,1,19,27,10,19,19,9,29,17,18,9,22,14,18,17,18,19,17,13,11,11,11,9,11,10,9,29,31,10,9,10,31,19,21,9,10,11,12,11,11,10,11,12,10,12,13,9,5,1,3,2];
const p=[],composite=new Uint8Array(90000);
for(let v=2;p.length<w.length+2;v++)if(!composite[v]){
 p.push(v);for(let q=v*v;q<composite.length;q+=v)composite[q]=1;
}
const checks=new Map([[8,349],[14,613],[16,701],[19,809]]);
const extra=new Map([[19,[10,2]],[23,[11,2]],[29,[13,4]]]);
const step=(old,u)=>{let d=[u];for(let j=0;j<old.length;j++)d.push(Math.abs(d[j]-old[j]));return d;};
let truth=[],cand=[],mark=3;
for(let n=1;n<=w.length;n++){
 const u=w[n-1],actual=(p[n+1]-p[n])/2;
 if(u<1||u>36||((u^actual)&7))throw Error('source '+n);
 mark+=2*u;if(checks.has(n)&&(mark!==checks.get(n)||composite[mark]))throw Error('not prime '+n);
 truth=step(truth,actual);cand=step(cand,u);
 for(let j=1;j<=Math.min(n-2,8);j++)if((truth[j]^cand[j])&7)throw Error('early color '+n);
 if(extra.has(n)){const [j,b]=extra.get(n);if((truth[j]^cand[j])&b)throw Error('extra bit '+n);}
 if(n===2&&cand[1]!==16)throw Error('no violation');
}
if(truth.length!==84||cand.some((x,j)=>x!==truth[j]))throw Error('no splice');
console.log({badWallAtDepth1:16,splice:84});
```
