# Eight oracle bits are necessary and sufficient in the star-header chart

2026-12-12. This sharpens the constant-query translation in the [PH oracle card](./riemann-ph-noncollapse-first-tests-20261212.md) and separates *arithmetic packing* from *query locality* using the [binary quartic phase header](https://github.com/eliottcassidy2000/math/commit/169b4b90039f4c5967d125212745ac1e0837a818).

**Model.** Keep both marked cycle signs on each pair involving the leaf center, and choose one of the two marked signs on each other leaf pair. The basis bits are arbitrary and independent; a query may read any of them. The claims are restricted to this family of bases, not all linear coordinate systems on the cycle code.

**Result.** Choosing the lower-ordered endpoint on every noncenter pair gives worst-case query cost exactly eight bits when there are at least four noncenter leaves. No alternate choice of one sign per pair with this header improves eight, even for an adaptive exact decoder. On cycles supported only on noncenter leaves, the corresponding optimal uniform mean is exactly 20/3. An optimum on *every* four-set requires the endpoint choices to form a transitive tournament.

## Gauge rule

Order vertices with anchor 0 first, then the center, then other leaves, then anchor 1 last. In the gauge all arcs out of 0 and the center-to-1 sign are fixed. Each noncenter leaf has a phase r_i equal to a product of its two header bits. A leaf-pair arc is its retained cycle bit multiplied by the phase of the endpoint selected for that pair (take the center phase as 1). An arc to 1 needs just its leaf phase. Any predictable orientation minus signs do not affect the set of queried bits.

Choose the lower endpoint on every pair. In any four-cycle a phase occurs when a vertex has an odd number of neighbors larger than itself in the ordering. The smallest and largest vertices have even counts, so at most two phases survive. The cycle uses at most four retained pair bits and at most four header bits, giving eight. On four distinct noncenter leaves a<b<c<d, the cycles a-b-c-d-a and a-b-d-c-a each have two surviving phases, while a-c-b-d-a has none. Their individual costs are 8,8,4. An XOR of independent bits cannot be read with any argument bit missing: changing only that bit gives identical answers to the queried positions and changes the result. This applies to adaptive queries as well, on every execution.

## Optimality for arbitrary endpoint choices in this chart

On a noncenter four-set, direct each of its six edges toward its selected endpoint. Let d_v be the number selected at v among its three incident edges. Across the three distinct Hamilton cycles in this set, a phase at v survives exactly d_v(3−d_v) times, since each of the three pairs of incident edges occurs once. Hence the total phase count is twice the number of vertices with d_v=1 or 2. There is at most one source and one sink, so this count is at least four. Also any individual cycle's phase count is even, since it has four endpoint selections total. Consequently some cycle uses at least two phases (hence eight bits including the four late bits), and the summed cost over three cycles is at least 3·4+2·4=20. Equality holds precisely when the induced choice tournament has a source and sink, i.e. is transitive. When at least four noncenter leaves are available, if every four-set is transitive then no directed triangle exists, so the global endpoint order is transitive.

This is an exact bound on an oracle **interface**, not a lower bound on PH. It leaves unchanged the negative control that the same basis can encode either a random oracle (noncollapse almost surely) or a TQBF oracle (collapse to PSPACE).

**Receipt.** The exact symbolic XOR replay checks all four-cycles through order 12 in the ordered chart and all 64 alternate endpoint choices on the four noncenter leaves at order seven. It counts support bits rather than sampling oracle answers. Run in Node; success is silent.

```js
const ok=(b,s)=>{if(!b)throw Error(s)};
const pop=x=>{let r=0;for(;x;x&=x-1n)r++;return r;};
function test(n,choice){
 let id=0;const use=()=>1n<<BigInt(id++),A=Array.from({length:n},()=>Array(n).fill(0n)),phase=Array(n).fill(0n),put=(i,j,b)=>A[i][j]=A[j][i]=b;
 for(let j=3;j<n;j++){const L=use(),H=use();phase[j]=L^H;put(2,j,L);put(1,j,phase[j]);}
 let bit=0;
 for(let i=3;i<n;i++)for(let j=i+1;j<n;j++)put(i,j,use()^phase[choice&(1n<<BigInt(bit++))?j:i]);
 let max=0,tot=0,cn=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)
  for(const p of [[a,b,c,d],[a,b,d,c],[a,c,b,d]]){
   const q=pop(p.reduce((s,x,i)=>s^A[x][p[(i+1)%4]],0n));
   max=Math.max(max,q);if(a>=3){tot+=q;cn++;}
  }
 return {max,tot,cn};
}
for(let n=4;n<=12;n++){const r=test(n,0n);ok(r.max<=8,"canonical cap");if(n>=7)ok(r.max===8&&3*r.tot===20*r.cn,"canonical sharp mean");}
for(let mask=0n;mask<64n;mask++){const r=test(7,mask);ok(r.max>=8&&r.tot>=20,"all endpoint choices");}
```
