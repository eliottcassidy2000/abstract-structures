# Hidden-mass redistribution makes closed-gap curvature strictly convex

The [zero-mass shear law](https://github.com/eliottcassidy2000/math/blob/cc3eee441476544463e220b1082c3a0e4df57f36/research/weil-periodic-dark-pole-zero-mass-shear-and-gap-closure.md) gives an affine simplex of positive silent masses that close a band gap while leaving a normalized locked wave fixed. The trace value and first derivative agree everywhere on that simplex. The magnitude of the second derivative is instead a **strictly convex quadratic** in the redistributed masses (unless there is only one silent mass). For a fully alternating zero mask its exact range can be given in closed form.

## The quadratic is a weighted variance

Fix a pole λ₀>0, a real locked wave x with x₀=0,x₁=1, and scalar period transfer M=μI, μ=±1. The recurrence is x_(j+1)=((d−λ m_j)/τ)x_j−x_(j−1) with diagonal d and coupling τ>0. Keep all masses at x_j≠0 fixed. Use the transverse solution y normalized by y₀=1,y₁=0. The transfer determinant is one, so at a zero j its value is y_j=1/x_(j+1). Thus y_j is fixed at all zero phases as well.

For a variation Δm on the closure simplex the transverse value at each nonzero site changes by y_j → y_j+x_j h_j, where
```
h_j = −(λ₀/τ) Σ_{i<j, x_i=0} Δm_i / x_(i+1)^2 .
```
Indeed the single-site change pulls back to a shear of the initial second column by a multiple of the first; the shears commute. Closure requires the sum over a whole period to vanish, so h_j is well defined up to a constant on the cycle. It is constant within each open zero gap and jumps proportionally to the change in the intervening mass.

Let X=Σ m_j x_j², Y=Σ m_j y_j² and Z=Σ m_j x_j y_j. The [trace derivative formula](https://github.com/eliottcassidy2000/math/blob/cc3eee441476544463e220b1082c3a0e4df57f36/research/weil-periodic-dark-pole-zero-mass-shear-and-gap-closure.md) with coupling τ gives T''(λ₀)=−2μ(XY−Z²)/τ². X stays fixed and the contribution to Y at the zero sites is fixed by the shear closure equation. Consequently the quadratic term of (XY−Z²) in the variation is
```
X Σ_{x_j≠0} m_j x_j² h_j² − (Σ_{x_j≠0} m_j x_j² h_j)²
= X² Var_w(h),           w_j=m_j x_j²/X.
```
Every zero gap has a nonzero site of positive weight. If the variance vanishes, all gap values of h agree, every jump is zero, and the variation is zero. Thus the second trace coefficient is not determined by the locked wave, its multiplier, and closure; on the closure simplex its absolute value is strictly convex.

## Sharp interval for the even all-alternating mask

Take 2k sites, k≥2, alternating zero and nonzero. Every nonzero site must have mass m=d/λ₀ and x_j=±1 there. Closure fixes the sum of the k silent masses to km. Their cumulative shears across the gaps have increments (d−λ₀ m_j)/τ. Choose h on the k nonzero sites with those increments (its additive constant does not matter). Then
```
|T''(λ₀)| = (2/τ²)(km)² [1 + Var(h)] .
```
The sharp minimum is (2/τ²)(km)², reached only when all masses equal m. For clocks constrained to have least period 2k this is an infimum instead. The sharp supremum is
```
(2/τ²)(km)² · [1 + (d/τ)²(k²−1)/12].
```
To see this, allow zero silent masses in the compact closure; a convex function on a simplex is bounded by its largest vertex value and strict convexity excludes any nonvertex maximizer. At a vertex, one silent site has all km and the others have zero. Up to a circular shift and additive constant, the k values of h form the arithmetic progression of step d/τ, giving the displayed variance. Positive profiles approach the vertex, and the segment from the uniform point to that vertex gives every intermediate curvature. Its nontrivial interior profiles have least period 2k because the unique heavier mass fixes the period. On the four-site example d=2,τ=λ₀=1, the positive closing profiles (2,a,2,4−a) have |T''|=32+8(a−2)², so 40 is the value at a=1, not a universal closed-gap coefficient.

## Exact replay (2,640 fixtures)

Checks the second coefficient by multiplying Taylor polynomials through degree two, with τ=λ₀=1, 2≤k≤16, 2≤d≤9, including the simplex vertices, the constant profiles and seeded positive profiles.
```js
function mat(c0,c1,A){
 const [u,v,w,z]=A;
 return [u.map((_,i)=>c0*u[i]+(i?c1*u[i-1]:0n)-w[i]),v.map((_,i)=>c0*v[i]+(i?c1*v[i-1]:0n)-z[i]),u,v];
}
function check(d,S){
 const k=BigInt(S.length),mu=k%2n?-1n:1n;
 let A=[[1n,0n,0n],[0n,0n,0n],[0n,0n,0n],[1n,0n,0n]],u=0n,H=[];
 for(const m of S){H.push(u);u+=d-m;A=mat(0n,-d,A);A=mat(d-m,-m,A);}
 if(u!==0n)throw Error("not closed");
 const g=d*d*(k*k+k*H.reduce((s,h)=>s+h*h,0n)-H.reduce((s,h)=>s+h,0n)**2n);
 if(A[0][2]+A[3][2]!==-mu*g)throw [d,S,A,g];
 return g;
}
let seed=1116;function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>3)%n;}
for(let k=2;k<=16;k++)for(let d=2;d<=9;d++){
 const D=BigInt(d),K=BigInt(k),L=(K*D)**2n,U=L+L*D*D*(K*K-1n)/12n;
 if(check(D,Array(k).fill(D))!==L||check(D,[K*D,...Array(k-1).fill(0n)])!==U)throw "endpoints";
 for(let i=0;i<20;i++){let S=Array(k).fill(1n);for(let j=k;j<k*d;j++)S[r(k)]++;const g=check(D,S);if(g<L||g>=U)throw "bounds";}
}
```

## Archive connections

- [Perpendicular Mondrian doubling](https://github.com/eliottcassidy2000/math/blob/5dda6a525d947af355102022ae1505039b0d7bc0/research/mondrian-perpendicular-doubling-2000-balanced-levels.md) retains a full geometric dimension register rather than inferring it from total area. Likewise closure keeps only the weighted mass total, while the curvature retains the distribution of cumulative gap increments.
- [Integral cubic runner frame](https://github.com/eliottcassidy2000/math/blob/52a1e50b24a4e0c84fe07b1c3b81b85197bc4e02/research/lonely-runner-integral-cubic-frame-kleene-replay.md) puts local tests in a single normalized frame before comparing them. Here the transverse frame is only determined up to adding x, and the variance discards exactly that gauge.
- [Catalan and tournament symmetry at 5, 14 and 42](https://github.com/eliottcassidy2000/math/blob/699fa8e697b5ee8f4352dd7d71f7eabe98b14ffb/research/first-42-catalan-frieze-tournament-symmetry-obstructions.md) shows equal counts do not identify symmetry carriers. Here equal gap closure can conceal both the constant clock and any least-period clock on the same mass simplex.
