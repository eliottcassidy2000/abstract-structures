# Exactly three five-site reciprocal areas exceed 7/3

In the dimensionless bulk kernel 1/(a−i), the only absolute augmented 3×3 determinants above **7/3** are **32/9, 64/25, and 576/245**. Each has one shape up to even translation and reflection about an integer or equivalently parity-preserving relabeling of the integer line. The third-place stencil has active sites 0,2,8 and inactive sites 1,7. Its squared coefficient is exactly (162/245)^2. The first two were identified in [Euler's runner-up proof](https://github.com/eliottcassidy2000/math/blob/00ad561d55c0532ff23215011e682a30ae2db7a2/research/euler-staircase-reciprocal-area-runner-up.md).

## A gap cutoff, not an arbitrary span

If any consecutive gap in the sorted five names is at least 18, cut there and zero the cross-cut reciprocals. Each deleted entry has magnitude at most 1/18. The six terms in the determinant expansion each contain two reciprocals and a one. A term either does not change or disappears with magnitude at most 1/18, since the other factor is at most one. Thus the determinant changes by at most 1/3.

After the cut, the [surplus-one factorization](https://github.com/eliottcassidy2000/abstract-structures/blob/1c13eaeea0d23558ab35edf4314560a7763b5bf4/abstract-concepts/staircase-separated-reciprocal-minor-factorization.md) makes the determinant zero unless the two region sizes are 3+2 or 4+1. In the first case its magnitude is a reciprocal difference (at most two) times one reciprocal (at most one). In the second it is an ordinary 2×2 reciprocal determinant, also at most two by expansion. Consequently a gap at least 18 cannot yield a determinant strictly above 7/3.

## Exact finite check

The first site can be 0 or 1 by even translation. Enumerate four positive gaps at most 17 and retain exactly three even sites. Use the integer Cauchy numerator and denominator. Exact JavaScript:
```js
const hits = [];
const gcd = (a,b) => b ? gcd(b,a%b) : a;
for(let m=0;m<2;m++)
for(let x=1;x<=17;x++) for(let y=1;y<=17;y++)
for(let z=1;z<=17;z++) for(let w=1;w<=17;w++) {
  const S=[m,m+x,m+x+y,m+x+y+z,m+x+y+z+w];
  const A=S.filter(n=>n%2===0), I=S.filter(n=>n%2===1);
  if(A.length!==3) continue;
  let N=BigInt((A[1]-A[0])*(A[2]-A[1])*(A[2]-A[0])*(I[1]-I[0]));
  let D=A.reduce((t,a)=>t*BigInt(Math.abs((a-I[0])*(a-I[1]))),1n);
  if(3n*N<=7n*D) continue;
  const g=gcd(N,D);
  hits.push([S.join(","),N/g+"/"+D/g]);
}
console.log(hits);
```

The recorded shapes are (0,1,2,3,4), (0,1,2,5,6) and its reflection, and (0,1,2,7,8) and its reflection. This is a finite certificate with an infinite-domain cutoff for a coefficient, not an optimization of the adaptive score.
