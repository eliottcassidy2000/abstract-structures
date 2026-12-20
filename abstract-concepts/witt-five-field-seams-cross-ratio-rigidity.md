# Five field seams: the F16 subline is the only exception

Extend the [four-seam rigidity theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/af435db263d07de8288b71793685e4a737cf2f5e/research/erdos-project11-four-seam-low-degree-rigidity.md) to five distinct lines through zero in K², K=F_(2^n). At Boolean degree ≤n and with the origin pinned to zero, the scalar patches supported on the five lines are precisely the whole-line constants with XOR zero, **except** for a projective F4-subline at n=4. The exceptional space has dimension eight rather than four. The cases n=4,5 are finite exact elimination; n≥6 is proved below. There is no Frobenius assumption.

## Eight-value ratio and generic configurations

As in the four-line proof, write the finite-slope values in the fiber over x≠0 as four bits. Their XOR is constant p by taking the top y coefficient. The y coefficients missing one bit give an affine map T(x) whose ratio T(x)/x is the subset sum of the active slopes. With fixed parity p there are at most eight different sums.

For any affine T(x)=L(x)+v, its ratio fibers are affine spaces with directions ker(L−a), pairwise intersecting trivially as vector spaces. If no fiber has dimension n and the maximum dimension d exceeds n/2, the total size is at most 2^d+7·2^(n−d). For n≥6 this is less than 2^n−1: the expression is convex in d, so test the two endpoints floor(n/2)+1 and n−1. Otherwise the size bound 8·2^floor(n/2) suffices for n≥7. At n=6, reaching 63 nonzero points requires eight full eight-point fibers. If v=0 they all contain zero, leaving at most 56 nonzero points; if v≠0 they are disjoint and avoid zero, so 64 points cannot fit. Thus T(x)/x is constant for n≥6.

If the four finite slopes are affinely independent over F2, the subset bits are individually constant. For a configuration normalized to ∞,0,1,a,b, the finite four are affinely dependent iff b=1+a. If dependent, change the pole from ∞ to 0 by inversion. The new finite four sum to 1+1/[a(a+1)], zero only if a²+a+1=0. Thus some pole works except on a projective F4-subline. Once the four finite profiles are constant, subtract their line indicators. The residue is supported on one line, and in coordinates making it vertical it equals the indicator x=0 times a function of y. Its degree is n plus that function's degree if nonzero, so the remaining profile is also constant. The pin gives the XOR condition.

## The subline for even n≥6

Normalize the finite slopes to F4. The same first-moment argument determines the four finite profiles up to XORing all four by a single bit h(x). Subtract four suitable constant line indicators, so the only finite profile left off x=0 is h(x) on all four slopes. Choose F4 coordinates x_i in K and take the second y coefficient deleting the two binary coordinates belonging to F4 coordinate y_i. Off x=0 this is the XOR over y_i=0 in the fiber. If x_i≠0, exactly one of the four points y=a x has y_i=0; if x_i=0, all four do. The coefficient is therefore h(x)·1[x_i≠0]. It has degree ≤2. At x=0 it must vanish as well: restricted to x_i=0 it would otherwise be a single-point function in n−2>2 bits.

Consequently fixing x_i to any nonzero value makes h affine in all other coordinates, since the degree-two polynomial h·1[x_i≠0] vanishes on the entire slice x_i=0 and thus has no monomial using only other coordinates. For any coordinate block k, compare its affine-linear part on two slices fixing nonzero values in distinct blocks i,j≠k. They intersect and leave k free, so the linear part in block k is constant independent of which other slice was fixed and its nonzero value. Three blocks suffice, as n≥6. Subtract the resulting common linear form. Then h on each nonzero slice depends only on its fixed value, and intersecting slices force the same constant on all of them. Hence h is affine away from zero. Any nonzero linear part in block k would contribute a degree-three monomial to h·1[x_i≠0] for i≠k (the indicator on two bits has degree two). This is impossible, so h is constant. The vertical-line argument completes the proof.

## Finite small-field census

Enumerate unordered a,b outside 0,1, after choosing ∞,0,1. Form all evaluation rows of monomials of degree ≤n−1 on the 5(2^n−1) nonzero supported points, and take nullity over F2. The duality is exact: summing products of monomials proves orthogonality to degree ≤n and the complementary binomial counts give equality. At n=4, 90 pairs give dimension four and the single F4 pair gives dimension eight. At n=5 all 435 pairs give dimension four. An independent rank computation for the subline at n=6 returns four.

Archive comparisons:
- [Two-anchor Witt cross-ratios](https://github.com/eliottcassidy2000/math/blob/11f1d0ad790a308ef97f048ea17b17356d734e4b/research/weil-witt-two-anchor-cross-ratio-loss.md): moving the pole can reveal which dependency belongs to the configuration rather than the chart.
- [Metallic-ratio census](https://github.com/eliottcassidy2000/math/blob/11f1d0ad790a308ef97f048ea17b17356d734e4b/04-computation/jc2_golden_corner_census_and_metallic_stratification.py): separate a finite exceptional parameter calculation from a uniform statement; no transfer to its conjecture.
- [Collatz edge triangles](https://github.com/eliottcassidy2000/math/blob/11f1d0ad790a308ef97f048ea17b17356d734e4b/05-knowledge/results/odd_square_20260921_edges.md): an ambient coordinate change is useful only if it preserves the actual marked family and its constraints.

```js
console.log((()=>{
const pop=x=>x?1+pop(x&(x-1)):0;
function ranks(n,mod){
 const q=1<<n;
 function mul(a,b){let t=0;while(b){if(b&1)t^=a;b>>=1;a<<=1;if(a&q)a^=mod;}return t;}
 const masks=Array.from({length:q*q},(_,x)=>x).filter(x=>pop(x)<n);
 const lists=Array.from({length:q+1},(_,s)=>Array.from({length:q-1},(_,i)=>{let x=i+1;return s===q?x:x*q+mul(s,x);}));
 const banks=lists.map(L=>masks.map(m=>L.reduce((v,x,j)=>(x&m)===m?v|(1n<<BigInt(j)):v,0n)));
 let out={};for(let a=2;a<q;a++)for(let b=a+1;b<q;b++){
  let piv=new Map(),L=[q,0,1,a,b];
  for(let k=0;k<masks.length;k++){
   let v=0n;for(let j=0;j<5;j++)v|=banks[L[j]][k]<<BigInt(j*(q-1));
   while(v){const z=v&-v;if(piv.has(z))v^=piv.get(z);else{piv.set(z,v);break;}}
  }
  const d=5*(q-1)-piv.size,typ=mul(a,a)^a^1;
  const key=[d,typ===0&&b===(a^1)?"F4":"other"].join(",");out[key]=(out[key]??0)+1;
 }return out;
}
return [ranks(4,19),ranks(5,37)];
})());
```
