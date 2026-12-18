# Nineteen distinct indices suffice for fixed-moment cubic intervals

For every sufficiently large integer R there is a fixed first-and-second-moment fiber of 19 pairwise distinct positive tetrahedral numbers whose totals contain R³ consecutive integers. Its index sum is O(R). Further, **every sufficiently large prescribed integer** is a sum of 19 pairwise distinct positive tetrahedral numbers, and separately of 19 pairwise distinct positive octahedral numbers. The moments in the prescribed-target result may vary between intervals. No five- or seven-term conclusion is claimed.

This is a distinct-index repair to the [15-slot repeated-index construction](https://github.com/eliottcassidy2000/math/blob/a4c3fd9c152112257ed02be3d865a452be3e9e1c/research/pollock-fifteen-slot-fixed-moment-cubic-interval.md), rather than another radix increase. Compare the [growing-radix circle](./pollock-growing-radix-four-slot-moment-circle.md), whose four-slot blocks have small but not constant total slot cost.

## Cubic jump, two quadratic rails

Write F(x)=(x³−x)/6, B=256R², H=20R, and allow changing H by a bounded constant. Use 19 offsets about H:
```
(2u, −u−1, −u+1),
(−v_i, v_i)                i=1,…,4,
(−w_i, 1+w_i)              i=1,…,4.
```
Let a=Σ w_i(w_i+1)/2 and b=Σ v_i². Offset sum is 4. Relative to the baseline of fifteen 0 and four 1 offsets, the squared-offset change is 2(3u²+1+b+2a), and the cubed-offset change is 6(u³−u+a). Impose 3u²+1+b+2a=B. The tetrahedral total is then
```
A+u³−u+a,     A=15 F(H)+4 F(H+1)+HB.
```
The moments are 19H+4 and 19H²+8H+4+2B.

For each integer z in [R³,2R³−1], take u two less than the largest even integer with u³≤z. Put a=z−u³+u and b=B−3u²−1−2a. Then (u+2)³≤z<(u+4)³ and R−4≤u≤2R. For large R, a is bounded above and below by absolute positive multiples of R² (e.g. a≤62R² for R≥8) and b≥119R², with b odd. All offsets have magnitude ≤16R+1, so all shifted indices are ≥2.

## Paying for distinctness with Jacobi counts

For odd b, Jacobi's [four-square formula](https://web.maths.unsw.edu.au/~mikeh/webpapers/paper18.pdf#page=1) gives r₄(b)=8σ(b)≥8b. For N=8a+4, all square representations have either all coordinates odd or all even by reduction mod 4. The all-odd count is r₄(8a+4)−r₄(2a+1)=16σ(2a+1), again linear from below. Taking absolute values and writing each odd magnitude as 2w+1 gives the desired triangular equation.

A forbidden coordinate value or a repeated absolute value removes Oε(N^(1/2+ε)) four-square representations. Fix that magnitude (or sum over the O(√N) possible repeated magnitudes) and, when necessary, fix one additional free coordinate to leave an ordinary two-square equation. Use r₂(m)≤4τ(m)=Oε(m^ε) for m>0 and r₂(0)=1; the bound follows, for example, by factorization in the Gaussian integers. It is uniform in the forbidden values. Thus for sufficiently large R the following choices always succeed:
1. Pick the four distinct w_i≥0 avoiding the at most six values that would make −w_i or 1+w_i equal one of the three cubic offsets. The half-centered pairs are internally distinct and mutually disjoint because their negative/nonpositive and positive sides separate.
2. Pick four positive v_i with distinct magnitudes, excluding the absolute values of all 11 existing offsets. Their signed pairs now introduce no collision.

This produces all the asserted tetrahedral totals in one fiber. The argument avoids any effective estimate for three-square representation counts.

## From an interval to a prescribed height

With H=20R, the left endpoint A+R³ is a cubic polynomial in R with positive leading coefficient. Consecutive left endpoints differ by O(R²), while intervals have length R³. They overlap from some R onward and exhaust a final ray of integers.

For octahedra use O(x)=4F(x)+x on the same shifted indices. The totals in a fixed fiber are a full step-four interval whose residue is 19H+4 mod 4. For each h=0,1,2,3 keep H=20R+h and let R grow. Each piece then covers one prescribed residue, and its left endpoints are again separated by O(R²), smaller than post-transfer interval length for all sufficiently large R. The four residue rays give the octahedral conclusion with no extra slot.

## Replay

```js
function verify(R){
  const H=20*R,B=256*R*R,F=x=>(x*x*x-x)/6,T=x=>x*(x+1)/2;
  const n0=15*F(H)+4*F(H+1)+H*B,presum=19*H+4,presq=19*H*H+8*H+4+2*B;
  function finder(f){
    const arr=[];for(let i=0;f(i)<=B;i++)for(let j=i+1;f(i)+f(j)<=B;j++)(arr[f(i)+f(j)]??=[]).push([i,j]);
    return (N,ban)=>{
      for(let s=0;s*2<=N;s++)for(const [a,b] of arr[s]??[]){if(ban.has(a)||ban.has(b))continue;for(const [c,d] of arr[N-s]??[])if(!ban.has(c)&&!ban.has(d)&&a!==c&&a!==d&&b!==c&&b!==d)return [a,b,c,d];}
      throw Error(`No representation at ${N}`);};
  }
  const tr=finder(T),sq=finder(v=>v*v);
  for(let j=0;j<R**3;j++){
    const n=R**3+j,u=2*Math.floor(Math.cbrt(n)/2)-2,a=n-u**3+u,b=B-1-3*u*u-2*a;
    const d=[2*u,-u-1,-u+1];
    const w=tr(a,new Set(d.concat(d.map(x=>1-x)).map(x=>-x)));
    d.push(...w.flatMap(x=>[-x,1+x]));
    const v=sq(b,new Set([0,...d.map(Math.abs)]));d.push(...v.flatMap(x=>[-x,x]));
    const z=d.map(x=>x+H);const s=f=>z.reduce((a,x)=>a+f(x),0);
    if(z.length!==19||new Set(z).size!==19||Math.min(...z)<2||s(x=>x)!==presum||s(x=>x*x)!==presq||s(F)!==n0+n)throw Error(`${R} ${j}`);
  }
  return R**3;
}
console.log([8,9,10,12,16].map(verify)); // 8065 checked targets in total
```

An actual remaining fixed-moment question is whether 15 or fewer distinct slots can give cubic intervals. Changing the quadratic rails to three variables brings unequal-coordinate and forbidden-value constraints into the three-square theorem; bare representability does not suffice.
