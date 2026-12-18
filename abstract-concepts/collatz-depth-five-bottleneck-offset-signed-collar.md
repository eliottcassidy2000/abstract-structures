# Depth five returns to an unattained Collatz collar on both rails

At depth two the + rail attains its optimum; at [depth three](./collatz-three-generation-eligible-fork-sharp-collar.md) neither does; at [depth four](https://github.com/eliottcassidy2000/math/blob/185fee2f9770a24a7938207938882545f21c4322/research/weil-collatz-depth-four-finite-signed-collar.md) the − rail attains its optimum. At depth five, **neither** rail attains the sharp ratio **524288/81** for a full 63-site eligible binary inverse fork (all sites distinct, positive, odd and prime to 3). This proves finite nonattainment, supplementing the [limiting slope recurrence](https://github.com/eliottcassidy2000/math/blob/0da2be212d71d882917058e518c88957c51e78e8/research/weil-collatz-eligible-binary-tree-optimal-limiting-collars-depth-six.md).

## A bottleneck recurrence avoids listing a quarter-million stencils

Normalize slopes in units of 1/243. For a fork rooted at z, each site is (Bz−sigma C)/243. At depth d and accumulated halving H, B=2^H·3^(5−d). The slope search at most R=524288/81 leaves just the rectangle B∈[162,1048576] and the + rail residues 443 and 659 mod 729. Residue reflection gives 286 and 70 on the − rail. The slope floor 162 can occur only at depth one with exponent one, so its offset C is always 81. The upper slope occurs only at the leaves.

The plus rail wants the **largest possible smallest** offset among its maximum-slope leaves. The minus rail wants the **smallest possible largest** such offset. For each child subtree return that child's optimized offset, then take the **second** in the favorable ordering over distinct children, since both children must work. A subtree containing no top-slope leaf uses +infinity on the plus rail and −infinity on the minus rail. These infinities are neutral under the respective min and max; a subtree that does not exist is instead discarded. More than one tree can have the same score; retrieving one is sufficient for limiting constructions.

For the two plus residue classes the optimal top offsets are (185777, 186641). For their two minus reflections the optimal top offsets are (629009, 559889). Compare each to (1048576·81/162=524288). Every plus offset is below this threshold; every minus offset is above it. In both cases the quotient of the two actual extreme-slope sites is strictly above R, regardless of whether other sites push the true ratio higher. The two reflected root classes have arbitrarily large odd roots, and the recurrence supplies actual full exponent stencils. Distinct equal-slope vertices have distinct offsets in the two retrieved examples on each rail, and different-slope coincidences are excluded by taking z sufficiently large. Thus the bound is sharp and not attained.

Other slope rectangles cannot beat R. All slope ratios have form (2^a3^b), (|b|le5). The next ratio above R is 6912 (compare the first power of two above R/3^b for each b). The depth-five normalized additive correction has magnitude at most (1/2+3/4+9/8+27/16+81/32=211/32). Thus for z≥105 every larger slope rectangle has ordinary ratio at least (6912(1−211/(32z))>R), on either rail. The remaining small roots are excluded by direct exact tree viability in the interval [m,Rm].

## Exact replay

```js
const P=[1,3,9,27,81,243,729],D=5;
function opt(v,L,U,s,d=0,H=0,C=0){
  const B=2**H*P[D-d];
  if(B<L||B>U||v%3===0)return null;
  const neutral=s===1?Infinity:-Infinity;
  if(d===D)return {score:B===U?C:neutral,t:[]};
  const children=[];
  for(let a=1;2**(H+a)*P[D-d-1]<=U;a++){
    const k=2**a*v-1;
    if(k%3===0){
      const w=opt(k/3%P[D-d],L,U,s,d+1,H+a,2**a*C+P[d]);
      if(w)children.push([a,w]);
    }
  }
  if(children.length<2)return null;
  children.sort(([,a],[,b])=>a.score===b.score?0:(a.score>b.score?-s:s));
  return {score:children[1][1].score,t:children.slice(0,2)};
}
const floors=new Set();
for(let d=0;d<=D;d++)for(let H=d;2**H*P[D-d]<=243;H++)floors.add(2**H*P[D-d]);
let found=[];
for(const L of floors){
  const U=Math.floor(L*524288/81);
  for(let v=1;v<729;v++)if(opt(v,L,U,1))found.push([L,U,v]);
}
if(String(found)!=="162,1048576,443,162,1048576,659")throw Error("slope boxes");
for(const [k,v] of [443,659].entries())for(const s of [1,-1]){
  const a=opt(v,162,1048576,s);
  if(a.score!==(s===1?[185777,186641]:[629009,559889])[k])throw Error("offset");
  let z=s===1?v:729-v;if(z%2===0)z+=729;
  function vals(x,o){return [x,...o.t.flatMap(([e,w])=>vals((2**e*x-s)/3,w))];}
  const V=vals(z,a);
  if(V.length!==63||new Set(V).size!==63||V.some(x=>x<=0||x%2!==1||x%3===0))throw Error("witness");
}
function actual(v,m,s,d=0){
  if(v<m||81*v>524288*m||v%3===0)return false;
  if(d===D)return true;
  let count=0;
  for(let p=2;81*(p*v-s)<=3*524288*m;p*=2){
    const x=p*v-s;
    if(x%3===0&&actual(x/3,m,s,d+1)&&++count===2)return true;
  }
  return false;
}
for(const s of [1,-1])for(let z=1;z<105;z+=2)if(z%3)
  for(let m=1;m<=z;m+=2)if(m%3&&actual(z,m,s))throw Error("small root");
```

This is a finite tree-width theorem with a limiting construction, not a period or convergence exclusion. The reusable part is the bottleneck carry test: it uses only tied extremal leaves, retaining which of two viable subtrees fixes the global bound.
