# Interior-disjoint width-eight Gilbreath diamonds: a sharp chart and an infinite packing

## A sharp two-block result in the literal C=10, K=40 chart

Use the prefix with four copies of (50,10), then eight copies of 210. Its endpoint measured from the first address is 1920. A full block F contributes eight copies of its mark; alternating A contributes four copies of (mark,10). Work on the original mark chart 10+40t and its legal mod-3 letters: t=2 mod 3 for F, t=1 mod 3 for A. Equivalently the full marks are 90 mod 120 and alternating marks 50 mod 120. If one starts with the all-wheel admissibility condition instead, these residues are forced by that chart: the prefix visits exactly two distinct residues mod 3, its endpoint x and x−10. A full mark must be zero mod 3, and an alternating mark not equal to −10 mod 3 introduces the third residue within two marked gaps.

The two next marks E,F' must have E>420 and F'>2E, the local strict first-hit test. Look at two alternative two-block paths in this chart, require identical integer endpoint, no common interior address, and test all prime wheels on the union. **The least largest gap is 22,610. The unique unordered optimum has masks AF versus FA.** Its mark pairs are (2450,11970) and (1890,22610). Both end at offset 107520 and have 30 distinct interior addresses in total.

This is a different domain from the [210-divisible full/full calculation](https://github.com/eliottcassidy2000/math/blob/ed28d21ae54e3e1d5a52a2a16f165c4374a48e1f/research/gilbreath-width8-disjoint-full-full-diamond-sharp-fixed-scale.md): here a common literal K=40 is mandatory throughout, but marks need not be 210-divisible. One block never works: equal masks and equal advance give equal marks; opposite masks and equal advance satisfy 8E_F=4(E_A+10), forcing an interior intersection at distance 2E_F. Two alternating-ending branches are impossible at *any* horizon because the same last filler forces the same penultimate address.

### Exact replay

The code enumerates the first three marks, derives the fourth from endpoint equality, and checks the addresses directly. Every candidate with cap H is represented: if masks coincide, distinct first marks are necessary, so one can order them; otherwise order the mask words. There are at most 48 addresses, hence no omitted prime above 47 needs a check. A second replay grouping independent enumerations of paths by integer endpoint was also used.

```js
function count(H){
 const prefix=[0,50,60,110,120,170,180,230,240,450,660,870,1080,1290,1500,1710,1920];
 const P=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47];
 const marks={F:[],A:[]}; for(let x=421;x<=H;x++) if(x%120===90)marks.F.push(x);else if(x%120===50)marks.A.push(x);
 const n=x=>x==='A'?4:8, words=['AA','AF','FA','FF'];
 const advance=(x,g)=>n(x)*g+(8-n(x))*10;
 function top(w,e,f){
  let x=1920,S=[];
  for (let j=0;j<2;j++) for(let i=0;i<8;i++)S.push(x+=w[j]==='A'&&i%2?10:[e,f][j]);
  return S;
 }
 const valid=(T)=>P.every(p=>new Set(T.map(x=>x%p)).size<p);
 const shared=(X,Y)=>{let i=0,j=0;while(i<15&&j<15){if(X[i]===Y[j])return true;if(X[i]<Y[j])i++;else j++;}return false;};
 const solutions=[];
 for(let i=0;i<4;i++)for(let j=i;j<4;j++){
  const w=words[i],v=words[j]; if(w[1]===v[1]&&w[1]==='A')continue;
  for(const e of marks[w[0]])for(const f of marks[w[1]])if(f>2*e){
   const X=top(w,e,f);if(!valid([...prefix,...X]))continue;
   const total=advance(w[0],e)+advance(w[1],f);
   for(const g of marks[v[0]]){
    if(i===j&&e>=g)continue;
    const h=(total-advance(v[0],g)-(8-n(v[1]))*10)/n(v[1]);
    if(h<=2*g||h>H||h%120!==(v[1]==='A'?50:90))continue;
    const Y=top(v,g,h);if(!shared(X,Y)&&valid([...prefix,...X,...Y]))solutions.push([w,e,f,v,g,h,1920+total]);
   }
  }
 }
 return solutions;
}
const expected=[["AF",2450,11970,"FA",1890,22610,107520]];
if(JSON.stringify(count(22610))!==JSON.stringify(expected)||count(22609).length)throw Error("cap");
```

## Polynomially many branches with disjoint interiors and one wheel bank

The [recombining-diamond theorem](https://github.com/eliottcassidy2000/math/blob/7fae4d2c17d452a83af037dd5496ab5e7b52e87a/research/ramanujan-gilbreath-shared-origin-recombining-diamonds.md) has a two-block perturbation (E+vΔ,F'−uΔ), where u,v are the numbers of marked slots in the two masks. It already constructs ≥ c j^B/(log j)^(2b) safe parameters at stage j: all hit the same endpoint and preserve the common prime omissions, and B can be taken above γ for target floor(j^γ) alternatives.

**Disjointness comes for free in its asymptotic exponents if the second block is full.** Every interior address inside the first block has Δ-slope rv>0, where r is the number of marks encountered. In the second block its slope is u(v−r)>0 before the endpoint, because a full mask has a mark in every slot. For any already selected parameter, each of its 2b−1 interior addresses forbids at most one new parameter per moving address of the next path. Thus greedily selecting one path removes at most (2b−1)^2 other parameters. No new local-wheel exclusion is being imposed. The old exponent B already ensures enough parameters for the same floor(j^γ) choices; optionally increase the finite start. The rejoin, growth band, common omission bank, and entropy (γ/2)N log N+O(N) therefore all survive. If the second block is alternating, the last interior slope is zero, and this is precisely the unavoidable penultimate overlap. This theorem starts after the finite common prefix allowed in the original construction; it does not assert that the finite chart optimum extends in every prescribed band.

The proof achieves actual address disjointness, not disjoint reductions at every wheel. In the opposite direction, even *perfect* wheel gluing cannot realize both paths as consecutive prime runs under one common integer translation. If all addresses of a diamond with r disjoint interiors happen to be prime under that translation, every chosen path must skip at least (2b−1)(r−1) other primes strictly between the common endpoints. This obstruction is independent of size, wheel depth, and admissibility. It rules out the simultaneous transfer, not the possibility of one path occurring on consecutive primes.

## Three archival checks

- [Quadratic sum–product key](https://github.com/eliottcassidy2000/math/blob/5990281e061bc4a4ec3966bec0294455db61d56f/05-knowledge/results/five_six_to_seven_eight.out): for full/full two-block diamonds, endpoint equality fixes the sum of the marks. If one also reads their product, the markers are the unordered roots of the same quadratic; strict doubling fixes their order. The second symmetric read therefore distinguishes every two-block full/full alternative even when the endpoint does not.
- [Vieta/aliquot triangular carrier](https://github.com/eliottcassidy2000/math/blob/8f7e73b7589c84362992545318c6defb6c48db57/05-knowledge/hypotheses/HYP-2220-vieta-perfect-aliquot-carriers.md): its exact T_n=C(n,2) counting shadow suggests charging collision tests to unordered pairs of arms. For r distinct arms with 2b−1 interiors each, a direct pairwise verifier needs at most C(r,2)(2b−1)^2 equality tests; the slope proof explains when each equality bans only one parameter rather than every parameter.
- [Farey interval-core profile](https://github.com/eliottcassidy2000/math/blob/a3540cc1666092182e26ea3c68434fdcc7836332/01-canon/theorems/THM-826-farey-profile-theorem-interval-core-measure.md): its gaps can be accounted for independently only after proving the no-intrusion property. Here the ordered seams plus strictly interior address lists give exactly that separation for successive diamonds; the final-filler zero-slope cell exhibits the failure within a diamond.

Nothing here proves the infinite Gilbreath conjecture.
