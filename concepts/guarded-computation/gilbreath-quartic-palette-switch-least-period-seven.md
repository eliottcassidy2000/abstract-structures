# A seven-phase switch defeats the fixed-palette quartic cap

The [fixed-palette waiting law](https://github.com/eliottcassidy2000/math/blob/67d5d959725a15bcfbc72460f46ee559d88a21cf/research/fermat-quartic-alias-all-exception-wait-law.md) bounds missed stops for each of 81 maximal legal eight-owner settings. Keeping the intercept constant but allowing those settings to change with j destroys the guarantee. **The least period of a switching schedule that avoids the wheel forever is seven.** Only two legal settings, each used in one contiguous block, suffice. No actual prime realization is asserted.

Here the whole offset palette, including which owners are aliased, can change with phase; this is stronger than choosing a single offset at each checkpoint *from one fixed palette*. In particular it is not a counterexample to the fixed-palette theorem.

## CRT reduces a schedule of period L to gcd(L,15015)

For intercept b, let C_E(b)⊂Z/M, M=15015, be the stop positions of a single setting E. Its projection to Z/d is R_E(b;d), where d=gcd(M,L). The phase j≡r mod L intersects C_E exactly when r mod d belongs to R_E: the forward direction is immediate, the reverse is CRT on j.

Consequently some period-L schedule evades every stop iff the intersection of R_E over all allowed settings is empty. If it is empty, choose for each residue modulo d a setting omitting it, and repeat that d-periodic schedule. If the intersection is nonempty, every schedule has a stop in each lcm(M,L)-window: pick a common residue, any phase above it, and apply CRT. In particular d=1 cannot work, because each fixed setting stops at each intercept. This criterion is valid for any finite family of periodic stop sets.

## Exact replay and witness

At d=3 and d=5 no intercept has empty intersection. At d=7 precisely 980 of the 15015 intercept residues do. The first is b=56. With E=0 (all owners aliased, no new request), the projected stop set is {1,3}. With E=8 (request +68, leave its owner free, alias the other seven), it is {4}. Thus use E=8 for j mod 7 in {0,1,2,3}, and E=0 for {4,5,6}. Their stop residues never coincide with their assigned phases. No period below seven has gcd with M other than 1, 3, or 5.

```js
const D=[0,2,6,8,30,32,36,38],N=[60,62,66,68,-30,-28,-24,-22];
const P=[3,5,7,11,13],M=15015, S=[],R=Array.from({length:M},()=>[]);
const hit=(s,d,p)=>p.some(q=>(s+d)%q===0);
for(let s=0;s<M;s++)if(D.every(x=>hit(s,x,P))){
 const a=D.reduce((v,x,i)=>v|(hit(s,x,P.slice(0,4))?1<<i:0),0);
 const c=N.reduce((v,x,i)=>v|(hit(s,x,P)?1<<i:0),0);
 S.push([s,a,c]);
}
for(let j=0;j<M;j++)R[((j*j%M)**2+3*j)%M].push(j);
const O=Array.from({length:256},(_,i)=>i).filter(e=>!(e&(e>>4)&15));
const B=O.map(e=>S.filter(([s,a,c])=>(a|e)===255&&(c&e)===e).map(x=>x[0]));
const counts=[];
for(const d of [3,5,7]){
 const rr=R.map(J=>J.reduce((v,j)=>v|(1<<(j%d)),0));
 let wins=0;
 for(let b=0;b<M;b++){
  let both=(1<<d)-1;
  for(let i=0;i<O.length&&(both||(b===56&&d===7));i++){
   let r=0;for(const s of B[i])r|=rr[(s-b+M)%M];
   if(b===56&&d===7&&((O[i]===0&&r!==10)||(O[i]===8&&r!==16)))throw Error("witness");
   both&=r;
  }
  if(!both)wins++;
 }
 counts.push(wins);
}
if(counts.join()!=="0,0,980")throw Error(counts);
```

## Archive transfers and scope

- [Covering decorrelation near/far split](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/LEM-005-covering-decorrelation-near-far-split.md) distinguishes individual coverage mass from overlaps. Here the full intersection of phase projections matters, even though each fixed setting has positive stop mass; no decorrelation estimate is used.
- [Integral Čech retraction under finite Frobenius transport](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_symmetric_ghost_integral_cech_retraction_frobenius_20261210.md) keeps named transition maps when gluing. On the wheel the corresponding compatibility map is the shared quotient modulo gcd(M,L), not independent existence in the two clocks. This is no assertion of geometric descent.
- [Berggren parabolic and fixed-hypotenuse audit](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/berggren_parabolic_gaussian_torsor_thm3334.py) separates an orbit with a retained spine from a union of legal fibers. Here the actual switching word, not just the family of legal settings, is decisive; the same witness can be checked on one finite period.

For consecutive-prime applications, the precise extra hypothesis is now visible: merely showing membership in a legal palette at each checkpoint is not enough. One needs a persistent palette or control of the schedule’s shared residues. Neither is established at the actual Gilbreath boundary.
