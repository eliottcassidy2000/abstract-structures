# Four-local exact distance through fifteen on 24 marked flags

**Result.** With all 24 direct coordinates required and distinct parity checks touching at most four flags, the exact number of reads for target distance \(d\) is \(24+6(d-1)\) for \(2\le d\le15\). The same bank is nested across all fourteen distances. This extends the [five-round Gilbreath bank](https://github.com/eliottcassidy2000/math/blob/a656554cf35aa5cfe2a40a9b4dd999e78e79dc20/research/gilbreath-24-flags-four-local-optimal-distance-six.md). In particular, distance 9 takes 72 reads, and distance 15 takes 108. Guaranteed correction is for \(2e+s<d\) (e wrong replies, s erased replies). This protects the finite readout, not the prime prefix. At distance 15, the only minimum-weight responses are the 24 singleton changes.

## Incidence lower bound and affine construction

A singleton needs \(d-1\) extra incidences, giving the lower bound. The first seven rounds form a known type of [resolvable group-divisible design](https://www.sciencedirect.com/science/article/pii/S0012365X01002990), here explicitly from the affine planes on eight binary points. Points are \((x,t)\) with \(x\in\mathbb F_2^3\), \(t\in\mathbb Z/3\). For each nonzero normal \(n\), and each pair \((b,c)\in\mathbb F_2\times\mathbb Z/3\), take the four points \((x,a_n(x)+c)\) for \(n\cdot x=b\). The arrays below have the exact local certificate: for two distinct base points \(x,y\), the three normals annihilating \(x-y\) give differences \(a_n(x)-a_n(y)\) running once through all three residues. Thus every intergroup pair meets once, and every intragroup pair misses. Seven is the maximum number of *pair-unique* rounds (each flag meets three partners per round). That bound does **not** limit the distance.

For the first \(k\le7\) rounds, on a changed support of size \(s\le k\), at least \(ks-s(s-1)\) check parities are odd: a block containing \(r\) changes loses \(r-(r\bmod2)\le2\binom r2\) incidences and each pair is charged only once. Total weight is at least \(s(k+2-s)\ge k+1\); larger supports have enough direct weight. Then append the seven explicit partitions below, permitting repeated *pairs* but no duplicate physical check. For each \(7\le k\le14\), the verifier checks every support of size at most \(k+1\) and finds that the only responses of weight \(k+1\) are the 24 singletons. Larger supports are already beyond \(k+1\). This is an exact finite verification on an explicit fixture, not an extrapolation past distance 15. In any odd-cardinality pass set, each nonzero translation changes the classification somewhere, so the same distance requirement is necessary and sufficient for worst-case full fixed classification on the stated menu.

**If direct reads are not compulsory**, there is a different unavoidable bound: at least \(\lceil25d/4\rceil\) four-local reads. The 24 singleton differences force \(24d\) incidences; the all-ones difference forces at least \(d\) odd-size rows, each costing at least one incidence against a row of width four. Equivalently, add a virtual 25th flag to every odd row, obtaining an even-weight check system whose complementary inputs agree. No claim here that this unrestricted bound is attained.

## Exact replay (JavaScript)

```js
const a=[1,0,2,0,1,2,2,2,1,2,2,1,2,0,0,1,2,1,0,2,1,1,2,0,2,1,2,0,2,1,1,0,2,1,1,2,0,0,0,1,0,0,0,0,0,0,0,0,0,2,2,2,0,0,2,0];
const extra=[[[6,11,13,23],[4,9,14,16],[1,12,17,22],[3,10,15,21],[0,5,7,19],[2,8,18,20]],[[2,6,10,19],[1,12,20,23],[5,8,11,22],[0,9,14,17],[3,4,15,18],[7,13,16,21]],[[5,7,11,22],[3,12,13,14],[2,4,10,18],[1,6,8,19],[15,20,21,23],[0,9,16,17]],[[9,18,21,23],[1,5,6,15],[2,10,12,13],[4,7,11,19],[0,3,8,14],[16,17,20,22]],[[5,6,9,15],[4,13,20,21],[0,3,22,23],[7,8,18,19],[2,11,14,17],[1,10,12,16]],[[4,8,9,23],[2,12,13,22],[0,6,10,15],[3,11,18,21],[1,7,16,19],[5,14,17,20]],[[6,15,16,20],[1,2,11,18],[4,12,21,22],[3,5,10,17],[8,9,13,19],[0,7,14,23]]];
const dot=(x,y)=>{const z=x&y;return (z^(z>>1)^(z>>2))&1;};
const rows=Array.from({length:7},(_,i)=>Array.from({length:6},(_,b)=>
 Array.from({length:8},(_,x)=>x).filter(x=>dot(i+1,x)===(b/3|0))
 .map(x=>3*x+(a[8*i+x]+b%3)%3))).concat(extra);
const mask=B=>B.reduce((s,i)=>s|1<<i,0);
const pc=x=>{x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);
 return (((x+(x>>>4))&0x0F0F0F0F)*0x01010101)>>>24;};
for(const R of rows) if(R.length!==6||R.some(B=>B.length!==4)||
 new Set(R.flat()).size!==24||R.flat().some(i=>i<0||i>23)) throw Error("partition");
if(new Set(rows.flat().map(mask)).size!==84)throw Error("duplicate query");
for(let x=0;x<8;x++)for(let y=x+1;y<8;y++){
 const D=[];for(let n=1;n<8;n++)if(!dot(n,x^y))D.push((a[8*(n-1)+x]-a[8*(n-1)+y]+3)%3);
 if(D.length!==3||new Set(D).size!==3)throw Error("difference");
}
for(let k=7;k<=14;k++){
 const C=rows.slice(0,k).flat().map(mask);
 const T=Array.from({length:3},(_,j)=>Array.from({length:256},(_,x)=>{
  const r=[0,0,0];for(let i=0;i<C.length;i++)if(pc(C[i]&(x<<(8*j)))&1)r[i>>5]|=1<<(i&31);
  return r;
 }));
 let ties=0;
 function visit(i,s,x){
  if(s){
   const [A,B,D]=[T[0][x&255],T[1][x>>8&255],T[2][x>>16]];
   const w=s+pc(A[0]^B[0]^D[0])+pc(A[1]^B[1]^D[1])+pc(A[2]^B[2]^D[2]);
   if(w<k+1||(w===k+1&&s!==1))throw Error([k,s,x,w]); if(w===k+1)ties++;
  }
  if(s<=k)for(;i<24;i++)visit(i+1,s+1,x|1<<i);
 }
 visit(0,0,0);
 if(ties!==24)throw Error([k,ties]);
}
```

## Archive connections and failure tests

- [Moore-57 signed lifts](https://github.com/eliottcassidy2000/math/blob/723a3b61cb520ea8ce6150b56540b32595b6c333/05-knowledge/results/moore_mazur_contacts_20261129/SIGNED-LIFTS.md): our three normals must realize three *different* differences. Apply the archive's collision test to three routes: two binary signs necessarily give a repeated sign, while three phases remove that local obstruction. This is not a consistent Moore lift: its second-diagonal agreement is a further constraint.
- [Twin-prime aliquot rails and tournament path replay](https://github.com/eliottcassidy2000/math/blob/8890842d9e2ca9dd9d1edeb1a859008a631abe0d/05-knowledge/results/twin_prime_aliquot_square_tournament_20261208/replay.cjs): in the p=197 arc reversal, compare 61 lost paths with 63 gained instead of the net change two. Likewise, the repeated-pair count stops certifying this bank after round seven, so compare the full response on each changed support rather than a proxy.
- [Frobenius coset and subset orbits](https://github.com/eliottcassidy2000/math/blob/2b15158792bfcac6b946a70b7cf25defecac0205/research/projective_subset_frobenius_even_square_fields_coset_closed_census_20261214.md): compare lifting a projected orbit with retaining its phase. In our exact case, adding one constant to a whole base plane fixes the partition of checks, just relabeling \(c\), while changing one point on that plane collides on an intergroup pair (its difference repeats a value from another normal).
