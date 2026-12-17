# Independent lexicographic audit of the 23-wheel first defect facet

On a full absolute-color lap of length 446,185,740, the far endpoint has 61,449,412 selected gaps with 9,182,568 mismatches, 0.2988659354 defects per selected pair. These counts independently match twice [Heraclitus's primorial-lap result](https://github.com/eliottcassidy2000/math/blob/276f0132489896e0a968bc5786bd34eba5b327eb/research/heraclitus-gilbreath-half-gap-defect-frontier-through-19.md#first-facet-through-23-and-sharp-finite-intercepts). They go beyond the [2,425,000 direct insertions](https://github.com/eliottcassidy2000/abstract-structures/blob/ef91a3f5366199fd771c4b8243fdba8b72ac62d2/concepts/exact-vs-noisy-traces/greedy-wheel-local-inverse-sharp-first-slope.md) in the original greedy backbone.

The supporting score is k−2e for k selections and e mismatches. Use the four-state sweep of the last mod-four bit and the expected flip, and track the lexicographic pair (k−2e,e). A clean selection adds (1,0), a wrong selection adds (−1,1), and a skip leaves the state and score unchanged. Among maximum-primary cycles this secondary objective gives the far endpoint in one scan rather than an arbitrarily fine rational price search. A closed walk splits into simple cycles: if the first score is optimal, every positively weighted cycle must already be primary-optimal, and then the second mean cannot exceed the maximum secondary mean of those cycles. The winning state is 1, with a one-lap self-loop. Convex combinations with a clean optimal loop are attained asymptotically by concatenating repeated copies with bounded joins. Only wheel attainment is asserted.

The 23-wheel matrices below are in row-major order; one lap here returns the absolute color without relabeling it.
```
[43084272,43084274,43084275,43084273,43084274,43084276,43084277,43084275,43084273,43084275,43084276,43084274,43084275,43084277,43084278,43084276]
[9182569,9182569,9182568,9182570,9182568,9182568,9182567,9182569,9182569,9182569,9182568,9182570,9182567,9182567,9182566,9182568]
```

Recompute in constant transfer space (sieve storage excluded):
```js
const V=9699690,P=[3,5,7,11,13,17,19], keep=new Uint8Array(V).fill(1), U=[];
for(const p of P)for(let j=(p-1)/2;j<V;j+=p)keep[j]=0;
for(let j=0;j<V;j++)if(keep[j])U.push(j);
const d=new Int32Array(16).fill(-1000000000),e=new Int32Array(16);
for(let j=0;j<4;j++)d[5*j]=0;
for(let t=0;t<23;t++)for(const j of U){
  if((2*(t*V+j)+1)%23===0)continue;
  for(let u=j&1;u<16;u+=4){
    const v=u+2;
    let x=d[u^1]+1,X=e[u^1],z=d[v]+1,Z=e[v];
    if(d[u]-1>x || d[u]-1===x && e[u]+1>X){ x=d[u]-1; X=e[u]+1; }
    if(d[v^1]-1>z || d[v^1]-1===z && e[v^1]+1>Z){ z=d[v^1]-1; Z=e[v^1]+1; }
    if(x>d[v] || x===d[v] && X>e[v]){d[v]=x;e[v]=X;}
    if(z>d[u] || z===d[u] && Z>e[u]){d[u]=z;e[u]=Z;}
  }
}
let B=[-1,-1,1];
function visit(a,b,Q,s,h){
  const S=s+d[4*b+a],E=h+e[4*b+a],n=Q.length,[x,y,m]=B;
  if(S*m>x*n || S*m===x*n && E*m>y*n)B=[S,E,n];
  for(let c=0;c<4;c++)if(!Q.includes(c))visit(a,c,[...Q,c],s+d[4*b+c],h+e[4*b+c]);
}
for(let a=0;a<4;a++)visit(a,a,[a],0,0);
if(String(B)!=="43084276,9182568,1")throw Error(String(B));
```

- [Two-path vertex deletion](https://github.com/eliottcassidy2000/math/blob/a3265ed8f3f9011aec42759f64570272570bee28/04-computation/m_vertex_deletion_recurrence.py): conditioning on named endpoints exposes a useful recurrence.
- [Horned-sphere return data](https://github.com/eliottcassidy2000/math/blob/2448e9a1cb8fcb2f5d054b2ae888d3c56147d310/research/alexander_horned_sphere_tournament_commutator_towers_20261213.md): local observations can agree while return data differ; a period must return its actual state.
- [Non-simple walk correction](https://github.com/eliottcassidy2000/math/blob/ad2c339f4fcf764057998a30112997057ddabff3/05-knowledge/results/nonsimple_walk_correction.out): simple cycles suffice here for mean optimization by decomposition, not for counting all admissible walks.

No implication for actual prime attainment, the Gilbreath leading wall, or Hardy–Littlewood cancellation is claimed.
