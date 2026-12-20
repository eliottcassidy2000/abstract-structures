# Replace the last reread by a fresh chord on the row-80 bank

On the finite row-80, 262,144-half-gap fixture with bands, parity and the full odd wheel through 47, let t≥2 be the number of allowed wrong reports and e≥0 the number of allowed announced erasures. If h=2t+e≤22, a strategy with **all intervals distinct** succeeds in at most **12h+1** attempts. In particular e=0 gives 24t+1 distinct attempts, matching [Euler's upper budget with rereads](https://github.com/eliottcassidy2000/math/blob/d91e9c095e8e624e663318946190ce9a863a8fca/research/euler-gilbreath-row80-many-lies-one-recheck.md) without reusing an interval. This is an adaptive upper bound, not an optimality claim.

Use [Hadamard’s 24 marked cuts and degree-h circulant](https://github.com/eliottcassidy2000/math/blob/7f078d3213ff4dd48ccf6ddcd28f44a08fc9b94e/research/hadamard-gilbreath-row80-fixed-interval-mixed-fault-circulants.md). An observed bit compares the displacement residues at two named cuts modulo 3. Any wrong row has a nonconstant coloring. For h in 4..22, only singleton-versus-rest cuts achieve cut size h. Indeed for the even circulants h=2r the minimum cut with both sides of size at least two is 4r−2, as checked below. For h=2r+1, adding antipodes cannot lower the nontrivial minimum, and 4r−2>2r+1 for r≥2.

Ask every circulant interval exactly once, even if one erases. If fewer than t nonerased replies disagree with the reference, accept. If more than t disagree, reject. In the boundary case exactly t disagree, a compatible wrong tape has at most 2t genuine disagreements on surviving queries and at most e more on erased queries. It must have exactly h disagreements overall and use all permitted erasures and lies. There are exactly two color classes: summing their edge boundaries gives twice the number of disagreements, while each nonempty proper class costs at least h. Therefore the color pattern isolates one singleton. All t reported mismatches are genuine on the wrong tape, as it spent all t lies masking its other mismatches. Two distinct reported mismatch edges identify the singleton by their common endpoint. If no common endpoint exists or fewer than e erasures were used, accept in this boundary case. Otherwise probe that endpoint against any unused circulant nonneighbor among the 24 marks. Such a chord exists since h≤22. Both tapes have exhausted the allowed lies; the wrong tape has also exhausted the erasures. If the chord is erased, the marked tape is the only possible one; if it survives its reply distinguishes the two. The procedure never reuses an interval.

A fully specified cut census checks the only additional graph fact:
```js
const n=24, full=(1<<n)-1;
const pop=x=>{x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;};
const minima=Array(12).fill(Infinity);
for(let s=0;s<1<<23;s++){ // exactly one representative per cut
  const w=pop(s); if(w<2||w>22) continue;
  let b=0;
  for(let r=1;r<=11;r++){
    const a=((s<<r)&full)|(s>>>(24-r));
    b+=pop(s^a); // offset r counts each such undirected edge once
    minima[r]=Math.min(minima[r],b);
  }
}
for(let r=2;r<=11;r++) if(minima[r]!==4*r-2) throw Error(r);
```

Three archive comparisons: [antipodal Lonely Runner cells](https://github.com/eliottcassidy2000/math/commit/30d5b82e9821b0adcb9d93f36fee9b5a084c44b5) use a second phase to resolve a first-read ambiguity; [successor rook counts](https://github.com/eliottcassidy2000/math/commit/0a0f07af439cc89fc2b3ba55d6cf557c40e2defc) are a reminder that two named incidences reveal an owner that one cannot; [physical rim exchange](https://github.com/eliottcassidy2000/math/commit/bab85334eec6f4a285c5301a35a526e76dc0de3e) distinguishes choosing an unused physical witness from rereading an original one. No infinitary Gilbreath claim is made.
