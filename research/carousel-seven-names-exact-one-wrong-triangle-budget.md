# Seven circular names need exactly 21 fixed triangle reads against one error

The [clean seven-name comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/ebb6f482aa9c127072ddf08d4f9df8c76c757fe7/research/carousel-seven-names-exact-unrestricted-fixed-triangle-bank.md) takes 14 unrestricted fixed reads. With one arbitrary wrong answer and no reread, the sharp cost is **21**. More generally, fixed distances 3, 4 and 5 cost 21, 28 and 35. Distance d covers any mix of e errors and r erasures with 2e+r<d. The reads are the same orientations of named triples as in the [unframed powered carousel](https://github.com/eliottcassidy2000/abstract-structures/blob/cb1889a57eee83fe9b118b2ab07e504f91dd4138/research/carousel-unframed-power-exact-cyclic-order.md); the modulus must still not divide the powering exponent.

Make any pair adjacent in a circular order and swap it. The changed triples are exactly all triples containing that pair. So a distance-d bank has at least d triangles through every pair. Counting incidences gives 3|bank|≥21d. The following two banks attain equality, and the full bank attains d=5:

    d=3: 012 013 014 023 025 036 045 046 056 124 126 135 136 145 156 234 235 246 256 345 346
    d=4: 012 013 014 015 023 024 026 035 036 045 046 056 123 125 126 134 136 145 146 156 234 235 245 246 256 345 346 356

Exact replay (works for the full 35-triangle bank too):
```js
const tris=[];
for(let a=0;a<7;a++)for(let b=a+1;b<7;b++)for(let c=b+1;c<7;c++)tris.push([a,b,c]);
function check(B){
 const words=[];
 function gen(p,left){
  if(left.length){for(const x of left)gen([...p,x],left.filter(y=>y!==x));return;}
  const r=[];p.forEach((x,i)=>r[x]=i);
  let w=0n;
  B.forEach(([a,b,c],j)=>{
   const v=(+(r[a]<r[b])+ +(r[b]<r[c])+ +(r[c]<r[a]))%2;
   w |= BigInt(v)<<BigInt(j);
  });
  words.push(w);
 }
 gen([0],[1,2,3,4,5,6]);
 let d=B.length;
 for(let j=1;j<words.length;j++)for(let i=0;i<j;i++){
  let x=words[i]^words[j], k=0;
  while(x){x&=x-1n;k++;}
  d=Math.min(k,d);
 }
 return [words.length,d];
}
for(const s of [
 '012 013 014 023 025 036 045 046 056 124 126 135 136 145 156 234 235 246 256 345 346',
 '012 013 014 015 023 024 026 035 036 045 046 056 123 125 126 134 136 145 146 156 234 235 245 246 256 345 346 356'
])console.log(check(s.split(' ').map(t=>Array.from(t,Number))));
console.log(check(tris));
// [720,3], [720,4], [720,5].
```

Each attaining bank is a design in the sense that every pair is read the same number of times. This proves the fixed, not adaptive, budget. The proof uses the marked orientation register, rather than allowing arbitrary linear combinations of triangle reports; moving the base frame still leaves these reports unchanged, and rebracketing the ordered product cannot change them.
