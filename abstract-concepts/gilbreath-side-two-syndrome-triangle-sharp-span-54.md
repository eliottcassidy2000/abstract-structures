# The side-two invisible Gilbreath triangle has sharp prime span 54

The [classification of invisible triples](https://github.com/eliottcassidy2000/math/blob/c5a68169a2b522644a84ad09e0ea27c842a9d5b0/research/shannon-gilbreath-pascal-syndrome-all-triangles.md) is realized on consecutive primes beyond the unit case. At height five (ordinary prime difference included), strict windows whose sign patterns differ on precisely a side-two invisible triangle, whose pointwise mod-8 marks match, and whose response vectors differ mod 8 have minimum common span **54**. The [unit-triangle minimum](https://github.com/eliottcassidy2000/math/blob/bdd18546a8a787c9739e170cd3115e5604a660a3/research/gauss-gilbreath-three-gate-collision-sharp-span-sixty.md) is 60 under its own matching test.

Two consecutive-prime lists attaining 54, checked at every intervening site by trial division, are
```text
640249 640259 640261 640267 640279 640303
1516817 1516819 1516829 1516843 1516847 1516871
```
The comparison flips are (2,0),(2,2),(4,0). The signed coefficient vectors on inputs p_j/2 are (1,-1,-2,4,-3,1) and (1,-1,2,-4,1,1); their difference is +4z²(z−1)². The apices are both exactly 1. So even equal marked spans **and identical current apex** do not identify the full signed response. This is an interior example.

## Exact short-span exclusion

Any such window starting above 11 must omit a residue modulo each of 3,5,7,11. These are necessary conditions, enough for exclusion below 54. The four odd-prime starts at most 11 each have ties and hence are not strict. Enumerate half-offsets 0<a<b<c<d<W at half-span W≤27. Mod-8 equality with equal starts mod 8 requires identical half-offset marks mod 4. (The first prime marks require starts equal mod 8.) The only two side-two triangles in height five have mask 133 or 266 with row-major numbering from zero after the first ordinary difference.

```js
function state(q){
  let g=q.slice(1).map((x,i)=>x-q[i]), m=0, b=0;
  for(let l=4;l;l--)for(let j=0;j<l;j++){
    const s=g[j+1]-g[j]; if(!s)return -1;
    if(s<0)m|=1<<b;
    b++; g[j]=Math.abs(s);
  }
  return m;
}
function vector(m){
  let u=Array.from({length:5},(_,j)=>Array.from({length:6},(_,i)=>+(i===j+1)-+(i===j)));
  let b=0;
  while(u.length>1)u=u.slice(1).map((x,j)=>{
    const s=m&(1<<b++)?-1:1;
    return x.map((v,i)=>s*(v-u[j][i]));
  });
  return u[0];
}
for(let W=5;W<=27;W++){
  const seen=new Map();
  for(let a=1;a<W;a++)for(let b=a+1;b<W;b++)
  for(let c=b+1;c<W;c++)for(let d=c+1;d<W;d++){
    const q=[0,a,b,c,d,W];
    if([3,5,7,11].some(p=>new Set(q.map(x=>x%p)).size===p))continue;
    const m=state(q); if(m<0)continue;
    const k=q.map(x=>x%4).join(), f=seen.get(k)??{};
    for(const t of [133,266])if(f[m^t]){
      const V=vector(m^t);
      if(vector(m).some((x,i)=>(x-V[i])%8))
        for(const u of f[m^t])console.log(2*W,[u,q].map(v=>v.map(x=>2*x)));
    }
    (f[m]??=[]).push(q); seen.set(k,f);
  }
}
```
Output is empty below 54. At 54 it gives the listed pair of offset shapes and its reflection. The sieve is only used for the lower bound; the actual consecutive-prime windows provide the upper bound.
