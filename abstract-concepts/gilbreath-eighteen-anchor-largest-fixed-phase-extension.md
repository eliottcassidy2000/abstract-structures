# The eighteen-return three-switch cube extends to a 54-coordinate common-phase box

Start with the [three-switch physical cube](https://github.com/eliottcassidy2000/math/blob/f9ffd29d69cf8caa21aa31357bc83263738efaa5/research/gilbreath-hub-eighteen-window-independent-physical-cube.md). Keep its exact anchor and the three named alternatives. Allow arbitrary additional physical digit alternatives, subject to **each prime retaining one phase over the entire extended box**. The maximal boxes form an antichain of **2,820** elements. The greatest number of adjustable coordinates is **54**, and the greatest volume is **2^37 · 3^17 = 17,748,888,853,923,495,936** physical eighteen-tuples. Exactly six boxes attain either maximum, and they attain both. In each of these six boxes 36 coordinates are frozen, 37 binary and 17 ternary. This is an anchored maximum, not a global maximum over all anchors. The eight original corners still give the prescribed three-bit signatures. No assertion is made that the same three bits remain isolated under every new switch.

## Exact antichain compiler

Each additional digit at a named coordinate is a bit of a mask; the anchor's original digits are implicit. Fix a prime. For every phase allowing the anchor together with the three original switches, form its mask of all allowed extra digits. An extension is legal at that prime exactly when its mask is contained in at least one of these phase masks. Delete contained masks and intersect the antichains prime by prime; drop contained intersections after each step. This is legitimate because containment is preserved under intersection with every later mask. Counting maximizers then requires only a product of the sizes of the local menus. The computation was cross-checked by deriving phase masks both from physical word lists and directly from single-offset veto masks.

Run after the `O` array and `gen` of the [decision diagram replay](https://github.com/eliottcassidy2000/abstract-structures/blob/d69f965c4f0ed58cd8f12fd959b2c9145ee725ba/abstract-concepts/gilbreath-hub-decision-diagram-five-seven-eight.md). This is a function body. The sorting score in `gen` affects processing order only, not eligibility, masks or any exact product in this calculation.

```js
const D=[3,3,2,2,3];
const base=[2,96,37,12,24,72,17,0,23,79,12,72,6,12,0,6,72,0];
const digits=O.map((_,w)=>D.map((d,k)=>Math.floor(w/D.slice(k+1).reduce((x,y)=>x*y,1))%d));
const anchor=base.flatMap(w=>digits[w]);let E=[],idx={};
anchor.forEach((a,i)=>{for(let c=0;c<D[i%5];c++)if(c!==a){idx[i+":"+c]=E.length;E.push([i,c]);}});
const bit=i=>1n<<BigInt(i),A=gen(18),ALL=bit(E.length)-1n;
const mark=H=>H.flatMap(S=>D.map((_,k)=>S.reduce((z,w)=>z|(1<<digits[w][k]),0)));
let K=A.map(({p,H})=>[p,[...new Set(H.filter((h)=>h.every((S,j)=>S.includes(base[j]))).map(h=>{const a=mark(h);return E.reduce((z,[i,c],k)=>a[i]&(1<<c)?z|bit(k):z,0n);}))]]);
if(!K.every(([p,L])=>L.length))throw Error("anchor not feasible");
const reduce=S=>{const out=[];for(const b of S){if(out.some(a=>(a&b)===b))continue;for(let j=out.length-1;j>=0;j--)if((out[j]&b)===out[j])out.splice(j,1);out.push(b);}return out;};
K=K.map(([p,L])=>[p,reduce(L)]).filter(([p,L])=>!L.includes(ALL)).sort((a,b)=>a[1].length-b[1].length);
const e=[[50,1],[10,0],[69,2]].reduce((z,[i,c])=>z|bit(idx[i+":"+c]),0n);let B=[ALL],trace=[];
for(const [p,L] of K){const Q=reduce(new Set(B.flatMap(b=>L.map(x=>b&x)).filter(x=>(x&e)===e)));if(Q.length>10000)throw Error("too large");if(Q.length!==B.length||Q.some(x=>!B.includes(x)))trace.push([p,Q.length]);B=Q;}
const end=B.map(b=>{const x=E.filter((_,j)=>b&bit(j)),counts={};for(const [i,c] of x)counts[i]=(counts[i]??1)+1;return [Object.values(counts).reduce((s,n)=>s*BigInt(n),1n).toString(),x];});
const max=end.reduce((s,[v])=>BigInt(v)>s?BigInt(v):s,0n);
const switches=e=>new Set(e.map(([i])=>i)).size;
const maxSwitch=Math.max(...end.map(([v,e])=>switches(e)));
if(A.length!==355||end.length!==2820||max!==2n**37n*3n**17n||
   maxSwitch!==54||end.filter(([v])=>BigInt(v)===max).length!==6||
   end.filter(([v,e])=>switches(e)===54&&BigInt(v)===max).length!==6)
 throw Error("maximum box");
return end.filter(([v])=>BigInt(v)===max);
```

## Whole-union admissibility, still not actual prime runs

The union of endpoint offsets in each largest box has **3,596** distinct offsets. Compute that union by taking the at most 108 allowed words at each individual return, then translating by the fixed step, rather than enumerating corners. A direct residue check finds exactly 96 primes covered by the union, all from 17 through 751. These are precisely the individually 18-impermissive primes: there are 451 non-base primes through 3241, of which 355 are individually permissive, and no new obstruction appears between 3241 and 3596. Larger primes are automatic. Therefore **the individually forced dilation suffices for each entire maximum box at once**. This is admissibility of the union of all its corners, stronger than testing each corner separately. Under Dickson, each specified corner could be realized at arbitrarily large, potentially different starting primes with the common small-prime phases, by adding corner-specific composite guards for unwanted interior sites. Different corner runs cannot all be consecutive at the *same* start; their first differing site prevents it.

## Three archive bridges

- [Mixed-sign Collatz CRT cylinders](https://github.com/eliottcassidy2000/math/blob/55afd043d7a3bd4d272d5a32a9a65f07681f1b58/research/fermat-mixed-signed-table-rails-affine-crt-cylinders.md): different local rail signs are choices inside one integer path, so a common clock condition is tested on the physical word, not on independently shifted realizations.
- [Two-copy tournament recoloring](https://github.com/eliottcassidy2000/math/blob/55afd043d7a3bd4d272d5a32a9a65f07681f1b58/05-knowledge/results/chan_pak_actual_one_color_collision_exponential_fibers_20261210.md): a pooled one-copy count misses the joint coupling. Here treating each corner as separately permissible can miss failure of a shared phase; containment in one phase box is the correct extra read.
- [Seifert gauge and integral descent audit](https://github.com/eliottcassidy2000/math/blob/55afd043d7a3bd4d272d5a32a9a65f07681f1b58/05-knowledge/results/broad_geometry_reconstruction_20261019/review/independent_review.md): a quotient calculation and a choice of common marked representative are separate steps. Here passing each prime supplies the local representative for the whole box; CRT combines these representatives, while actual prime realizations require a further theorem.
