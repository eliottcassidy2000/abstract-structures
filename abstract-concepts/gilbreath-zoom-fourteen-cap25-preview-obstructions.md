# Preview obstructions at the ambiguous raw-cap rungs 14 and 18

The unrestricted cap for B=14 is [bracketed between 25 and 26](https://github.com/eliottcassidy2000/math/blob/3e04a4a37ed978c8a0d929d47d481d4305dc7bb0/research/shannon-gilbreath-zoom-fourteen-cap24-witness.md). At cap 25, **every strategy with preview length 1, 2, or 3 fails**, allowing all physical ordered pairs and all distance changes. Here preview length h includes the current symbol in the known buffer when a pair is chosen (the convention of [Cauchy's cap-30 certificate](https://github.com/eliottcassidy2000/math/blob/e84605e23c935a70a4156d754d55a5f80a3d3bd3/research/cauchy-gilbreath-paired-zoom-preview-game-cap30.md)). Cap 33 at B=18 also fails with preview lengths 1 and 2.

At B=14 the first empty sections appear at rounds 7, 10, 11 with lexicographically first empty buffers (0), (0,8), and (2,11,10). At B=18 they appear at rounds 7 and 10 with buffers (0) and (0,10). The controller may choose its initial pair as a function of the whole initial buffer; emptiness rules this out too. All symbols in the respective alphabet are used in the universal transition check. These are finite-horizon adversarial results, not fixed words excluding caps 25 or 33 offline. Padding with a last dummy read makes the required pair transitions interior; none relies on forcing two copies of the final coarse symbol.

```js
function preview(B,C,h){
 const n=C+1,N=n*n,L=B+1,W=L**h,block=W/L;
 const T=Array.from({length:L},()=>Array(N).fill(0n));
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++){
   const bc=Math.abs(b-c),q=Math.abs(Math.abs(a-b)-bc);
   if(q>B)continue;
   for(const z of [bc-q,bc+q])if(z>=0)for(const d of [c-z,c+z])
     if(d>=0&&d<n)T[q][a*n+b]|=1n<<BigInt(c*n+d);
 }
 let S=Array(W).fill((1n<<BigInt(N))-1n);
 for(let round=1;;round++){
   const tail=Array.from({length:block},(_,j)=>[...new Set(S.slice(j*L,(j+1)*L))]);
   const R=S.map((s,w)=>{
     const q=Math.floor(w/block); let x=0n;
     for(let i=0;i<N;i++)if((s>>BigInt(i)&1n)&&tail[w%block].every(z=>Boolean(z&T[q][i])))
       x|=1n<<BigInt(i);
     return x;
   });
   const e=R.findIndex(z=>z===0n);
   if(e>=0)return [round,e];
   if(R.every((z,i)=>z===S[i]))return null;
   S=R;
 }
}
for(const [B,C,h,round,w] of [[14,25,1,7,0],[14,25,2,10,8],[14,25,3,11,625],[18,33,1,7,0],[18,33,2,10,10]]){
 if(String(preview(B,C,h))!==String([round,w]))throw Error([B,C,h]);
}
```

The state recurrence is exact: the pair and pending buffer together determine every legal physical transition; for each newly revealed symbol we require a possibly different successor. Duplicate successor sections may be omitted from that universal check without changing the condition. These distinctions are adjacent to the [offline versus all finite preview theorem for the fixed-distance carrier](https://github.com/eliottcassidy2000/abstract-structures/blob/305dcb7fd445657cdecd8c812718ad34c1b58a1b/abstract-concepts/gilbreath-fixed-carrier-zero-delay-defeats-finite-preview.md), but this variable-distance calculation does not establish all finite preview failure.

Three archive bridges: [Paley sign-twist audit](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/each-prime-is-its-paley-tournament-a-periodic-table-of-2-3-5-7-11-for-lrc14-boxeph-S215.md) suggests distinguishing reversing a pair from complementing its values; [five-frontier interface audit](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/five-frontier-common-object-interface-synthesis-codex-20260803.md) suggests carrying the pending buffer as part of the state; [Runner proof-route audit](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/improved-lrc14-proof-route-integrating-the-2025-literature-kps.md) motivates preserving the exact base assumption of a transfer (a fixed word is not a lookahead adversary). No actual-prime adjacency or leading-wall conclusion.
