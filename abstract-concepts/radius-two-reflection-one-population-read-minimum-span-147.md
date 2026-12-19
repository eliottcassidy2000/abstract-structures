# One aggregate reflection probe: minimum occupied span 147 at binary radius two

A probe here reads the *signed difference of total populations* after updating a single chosen finite seed by a Boolean radius-two rule and by its reflected rule. For nonzero vacuum output take the finite difference, as the shared background cancels. The decision is whether this difference always vanishes on every finite seed. This is not rule identification, and the reading has full integer precision.

[The short probe bank](https://github.com/eliottcassidy2000/math/blob/9c28f90ca694b5724a5e45d62ad5f99c677416ca/research/binary-radius-two-reflection-transport-exact-census.md#three-aggregate-probes-suffice-at-the-shortest-possible-span) uses three outputs and only span five. **With exactly one output the shortest occupied span is 147. There are exactly 510,048 shortest seeds up to translation**, or 255,024 up to translation and reflection. A witness is
```
101100010110001011000101100010110010110010110010110010110010110010110010110010110010110010110010110010110010110010110010110010110010110010110010111
```
whose read is (23U-19V+W), where (U,V,W) are the population differences on 1011, 10011, 10111, respectively.

## Why the search proves optimality

There are twelve five-bit reversal pairs whose entries can differ. Their differences are independently in ({-1,0,1}); each of the (3^{12}) vectors comes from an actual Boolean truth table. The three row vectors below give (U,V,W) as linear forms. By the connected reversal quotient they span the three-dimensional space of population obstructions, so all-seed equality is equivalent to (U=V=W=0). Project the (3^{12}) vectors to these three coordinates and discard zero; identifying vectors proportional over the rationals gives **273** forbidden orthogonality tests.

For any seed, its signed counts of visits to those twelve pairs also annihilate all gradients. Its coefficient triple in this row basis is therefore read off from columns 6, 9 and 23: minus column 6, column 9, column 23. These are private columns. As we append bits, keep the last four bits of the padded seed and the three cumulative coefficients. This state contains everything needed for the next append. Use leading zero padding, force first and last occupied bits, and append four trailing zeros when testing a word. Costless buffer zeros beyond those four add nothing. Count all prefixes reaching the same state and keep the lexicographically first witness; no test is run on fabricated coefficient triples. A state is accepted exactly if its three coefficients are not orthogonal to any of the 273 obstruction representatives. There are 469,265 prefix states at length 146 and none accepts after the required end bit and padding; the search has also rejected each smaller length. At 147 there are 478,994 prefix states before those tests. Reflection negates the three coefficients, so it pairs the shortest accepted seeds without fixed points.

The integer encoding below keeps each running coefficient in a biased byte; each sign of each coordinate counts one fixed nonconstant word, which cannot occur at two consecutive starts, so the absolute coordinate never exceeds 76 over the tested lengths including padding.

~~~js
const E=[[0,1,-1,1,-1,0,0,1,-1,0,0,0],[0,1,-1,0,0,0,1,0,0,0,1,0],[0,1,-1,1,0,-1,0,1,0,0,0,1]];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const vec=new Map();
function gen(j,s){
 if(j===12){const d=gcd(gcd(s[0],s[1]),s[2])*(s.find(x=>x)<0?-1:1);if(d){const z=s.map(x=>x/d);vec.set(z.join(),z);}return;}
 for(let t=-1;t<=1;t++)gen(j+1,s.map((x,i)=>x+t*E[i][j]));
}
gen(0,[0,0,0]); const Z=[...vec.values()];
const rev=w=>{let v=0;for(let i=0;i<5;i++)v=2*v+((w>>i)&1);return v;};
const lab=Array.from({length:32},(_,w)=>{const z=rev(w),m=Math.min(w,z),s=w===z?0:w<z?1:-1;return m===6?[-s,0,0]:m===9?[0,s,0]:m===23?[0,0,s]:[0,0,0]});
const u=lab.map(([a,b,c])=>a+256*b+65536*c),origin=128*(1+256+65536),shift=(q,b)=>(2*q+b)&31;
const good=new Map();function ok(v){if(good.has(v))return good.get(v);const a=(v&255)-128,b=((v>>8)&255)-128,c=(v>>16)-128;const t=Z.every(z=>z[0]*a+z[1]*b+z[2]*c);good.set(v,t);return t;}
let P=new Map([[(origin+u[1])*16+1,[1n,1n]]]),reports=[];
for(let n=1;n<=147;n++){
 let count=0n,w=null,coords;
 for(const [s,[cnt,word]] of P)if(s&1){let q=s&15,v=Math.floor(s/16);for(let j=0;j<4;j++){q=shift(q,0);v+=u[q];q&=15;}if(ok(v)){count+=cnt;if(w===null||w>word){w=word;coords=[(v&255)-128,((v>>8)&255)-128,(v>>16)-128];}}}
 reports.push([n,P.size,count.toString()]);if(count){if(n!==147||count!==510048n||String(coords)!=="23,-19,1")throw Error("wrong result");console.log({n,count:String(count),seed:w.toString(2),coords});break;}
 let Q=new Map();for(const [s,[cnt,word]] of P)for(let b=0;b<=1;b++){let q=shift(s&15,b),k=(Math.floor(s/16)+u[q])*16+(q&15),old=Q.get(k),v=2n*word+BigInt(b);if(old){old[0]+=cnt;if(v<old[1])old[1]=v;}else Q.set(k,[cnt,v]);}
 P=Q;
}
~~~

## Finite carry comparison

In the [Gilbreath cut-2000 tolerance calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/60dedbba1953b020d4b5e392bdf436c6d51ec134/abstract-concepts/rule30-reflection-rank-crossing-and-gilbreath-144-carry-toll.md), thresholds matter only when reaching a new supported shallow state at a lower cost. The complete list of effective allowances at that cut is **384, 416, 480, 496**. Below 384 there is no full bad tape; from 384 through 415 the true-upper suffix starts at 6739. At 416 or above it starts at 5872, and the extra states at 480 and 496 do not widen it. Sweep the minima over every full-supported state at cut 2000, then propagate each filtered frontier and check the true upper cap. Every cut in each feasible suffix is met by one full bad tape from the earlier result, hence all subsets of that suffix are also met. Neither the cartoon analogy nor this finite calculation controls the unrestricted prime array.

## Archive connections

- [Euler versus RP-even graph census](https://github.com/eliottcassidy2000/math/blob/86c73508a619c7c0c612032cdff1b9c25847064f/05-knowledge/results/trivial_vertex_s20gf.out): the finite examples separate two different class filters despite closely related counts. Here the common rank basis is valid, but realizing one separating aggregate requires a much larger seed.
- [Product graph](https://github.com/eliottcassidy2000/math/blob/82b66aaf7fb142a3f5d7fb470e6a5aef545fd5e1/07-reflections/product-graph-sc-spine-fractal-dimensions.md): use only its factor-pair incidence, not the proposed tournament-spine analogy. Many paths or factor pairs can lead to the same vertex; the probe recurrence likewise sums counts of distinct prefixes that reach one state instead of counting states as seeds.
- [Finite CRT orbit comparison for squaring](https://github.com/eliottcassidy2000/math/blob/b39949c67316f7fc3997402d290589d332e2bf59/05-knowledge/results/four_vertex_glue_fermat_20261029/FERMAT.md): time and relative phase must remain marked when gluing two projections. The four-bit suffix serves the corresponding exact role for overlap of the local probe words.
