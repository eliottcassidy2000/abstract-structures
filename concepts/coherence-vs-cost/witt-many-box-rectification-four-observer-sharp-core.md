# Four observers suffice, and four can be necessary, for one-tail rectification

Extend the [two-box formula](https://github.com/eliottcassidy2000/math/blob/a73c78d03204ccd859a7c81e14ff850e739a26d3/research/witt-rectification-exact-two-box-one-tail-overlap.md). This is the linear-in-tails slice with no additional Witt vanishing gates. Work over a field; the heads x,y have weight one and the tails A,B have weight p. A homogeneous polynomial H+A P+B R has weight D. Observer j demands that after A→A+α_j F(x,y), B→B+β_j G(x,y) the first-slot weights lie in the clipped interval [l_j,u_j]. The homogeneous head carries have degree p; let d_A be the largest y-power of nonzero F and d_B the largest x-power of nonzero G. Parameters α_j and β_j can be independent and may be zero.

Set L=max l_j and U=min u_j. For each α value take the largest left endpoint among reads with that value. Let g be the second-largest of these group maxima, or 0 if only one group. Similarly, for each β value take its smallest right endpoint. Let h be the second-smallest such minimum, or D if only one group.

The joint dimension is zero if L>U. Otherwise it is the sum of the lengths of the three integer intervals
```
[L,U],  [max(L,p,g+d_A),U],  [L,min(U,D−p,h−d_B)].
```

**Proof.** Every tail first-slot weight lies in [L,U]. Its A-spill in the head can extend only leftward; its B-spill can extend only rightward. At a head weight r<L the out-of-box reads prescribe the head coefficient to be minus α_j times the same A-spill coefficient. Agreement is automatic when there is only one excluded α group. When there are at least two, equivalently r<g, that spill must be zero. There is no B-spill at such r. High weights r>U have the dual criterion: B-spill must be zero when r>h. The minimum exponent of a product is the sum of the minima; the maximum behaves similarly. Thus the linear tail contributions are precisely the two stated intervals. The head has free coefficients in [L,U], and elsewhere the head correction is unique. The two-box case follows by setting one read's scalars to zero and the other's to one.

**Four actual reads recover the entire overlap.** Retain observers attaining the two largest left group maxima (or the one if alone), and the two smallest right group minima (or the one if alone). The retained subset has exactly the same L,U,g,h: any extra retained reads are from the original family and cannot improve those extrema. Its overlap contains the full overlap and has the same finite dimension, so it is the same subspace. If L>U, two reads already certify emptiness.

**Sharpness.** In F5 take D=20, p=5 and d_A=d_B=2. Use the four reads
```
interval       α  β
[8,20]         0  0
[7,20]         1  1
[0,12]         2  2
[0,13]         3  3
```
The joint dimension is 13. Removing one read in the displayed order raises it to 17, 14, 17, 14, so no three-read subset suffices. Sparse or dense interior carry coefficients give the same answer provided their stated extrema are nonzero.

## Exact replay and archived comparisons

The replay compared the formula against exact coefficient elimination in 10,500 systems with two to six reads over F5, degrees 0–24, independent carry scalars, and both nested and crossing caps.

- [Petersen independent-set polynomial](https://github.com/eliottcassidy2000/math/blob/744cd2b3cb1065ce3ce29de674b9544f4bff9c17/05-knowledge/results/petersen_tricks_s116k.out): A scalar total loses the size distribution (for Petersen, 76 at 1 but 461 at 2). Here dimension alone loses observer identity; the four-observer result keeps the actual intersection.
- [Collatz basin-series boundary](https://github.com/eliottcassidy2000/math/blob/9721b219f700b086673b3d4f0a489572b5608452/05-knowledge/results/procgen_continuous_20260925_natural_boundary_mahler_harmonic.md): That archive tests whether restricted continuations determine the whole series. Our finite analogue needs actual observer coordinates; knowing that every pair has a large overlap does not fix the multiway subspace.
- [Seven-gap circular deficit](https://github.com/eliottcassidy2000/math/blob/f9b5e2b16150e66c0e6ae29e5d0b4972557896ab/04-computation/lean/TournamentH7/TournamentH7/LRCSevenGap.lean): A single additional marked sum detects a circle packing obstruction. In the rectification model it is the first *different* pinned carry scalar at an end that detects a forbidden spill.

```js
console.log((function(){

const p=5,d=2,mod=x=>(x%p+p)%p,inv=[0,1,3,2,4];
const len=(a,b)=>Math.max(0,b-a+1);
function formula(D,R){
 const l=Math.max(...R.map(z=>z[0])),u=Math.min(...R.map(z=>z[1]));if(l>u)return 0;
 const A=new Map,B=new Map;
 for(const [x,y,a,b]of R){A.set(a,Math.max(A.get(a)??0,x));B.set(b,Math.min(B.get(b)??D,y));}
 const g=[...A.values()].sort((a,b)=>b-a)[1]??0,h=[...B.values()].sort((a,b)=>a-b)[1]??D;
 return len(l,u)+len(Math.max(l,p,g+d),u)+len(l,Math.min(u,D-p,h-d));
}
function rank(D,R){
 let n=0;const P=new Map;const width=D+1;
 for(let f=0;f<3;f++)for(let j=0;j<=D;j++){
 if(f===1&&j<p||f===2&&j>D-p)continue;n++;
 const row=new Map();
 for(let k=0;k<R.length;k++){
  const [l,u,a,b]=R[k],bad=r=>r<l||r>u;
  if(bad(j))row.set((3*k+f)*width+j,1);
  if(f)for(let t=0;t<=d;t++){
    const r=j+(f===1?-t:t),c=mod((f===1?a:b)*(t+1));
    if(bad(r)&&c)row.set(3*k*width+r,c);
  }
 }
 while(row.size){
  const low=Math.min(...row.keys()),c=row.get(low),old=P.get(low);if(!old){P.set(low,row);break;}
  const a=mod(c*inv[old.get(low)]);
  for(const [q,v]of old){const t=mod((row.get(q)??0)-a*v);if(t)row.set(q,t);else row.delete(q);}
 }
 }
 return n-P.size;
}
let seed=64431;const rng=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
let count=0;let witness=null;
for(let D=0;D<25;D++)for(let k=0;k<420;k++){
 const cuts=Array.from({length:2+rng(5)},()=>{const l=rng(D+1),u=rng(D+1), a=rng(5),b=rng(5);return [Math.min(l,u),Math.max(l,u),a,b]});
 const f=formula(D,cuts),r=rank(D,cuts); if(f!==r)throw Error([D,cuts,f,r]);count++;
 const tw=[];for(let a=0;a<cuts.length;a++)for(let b=a+1;b<cuts.length;b++)tw.push(rank(D,[cuts[a],cuts[b]]));
 if(!witness && D>=10&&f>0&& Math.min(...tw)>f)witness={D,cuts,f,tw};
}
return {count,witness};

})())
```
