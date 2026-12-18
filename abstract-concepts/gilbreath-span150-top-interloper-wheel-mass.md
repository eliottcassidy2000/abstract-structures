# Exact top-tail weights for the strict span-150 prime wheels

The [exact interloper pool census](https://github.com/eliottcassidy2000/math/blob/bb05ae9f41258265d7a04e962690b0495d4a12b8/research/gilbreath-span150-interloper-maximum-48-and-coherent-pools.md) gives 13 and 18 maximal 48-site pools for the two boards. This is the other end of the distribution from the [pair and triple conditional factorial moments](https://github.com/eliottcassidy2000/math/blob/3aba90b99ba1920995dbbce242fbef506721e617/research/littlewood-gilbreath-span150-conditioned-interloper-correlations.md).

Choose a uniform CRT translation over odd primes through z, conditional on the required offsets surviving. Write ν_p(S) for the residue count of a mark set. For a fixed maximal pool T, the exact conditional probability of its survival is
```
∏_{3≤p≤z} [p−ν_p(A∪T)]/[p−ν_p(A)].
```
For z≥37 all maximum pools are mutually exclusive: if two survived, their union would exceed the computed ceiling already at the 37-wheel. Thus sum over the distinct maximum pools; do not sum over the empty-residue assignments that produced them. In the independent-origin comparison, the event that T is available to both boards has the product of their conditional probabilities. At a single common origin use A∪B as the base mark set instead.

| Conditional event | z=37, exact | z=149, approx. |
|---|---:|---:|
| Board A has 48 survivors | 19/289396800 | 5.67420e−17 |
| Board B has 48 survivors | 41/595353528 | 6.11028e−17 |
| 44 shared extra survivors, independent origins, both mark sets survive | 47/24613343695987200 | 2.40395e−31 |
| 44 shared extra survivors, same origin, the union survives | 1/4275000 | 7.61487e−16 |

The coherent-versus-independent rows use different experiments, not simply a ratio for two actual windows. At a common origin the visible union can share modular information; independently chosen origins impose two survival tests at every prime.

Beyond 150 there are no residue collisions between distinct offsets. Each single-board maximal pool therefore acquires the same extra factor (p−56)/(p−8) at every further prime. The top-event ratio B:A stops changing above 150 and is exactly
```
11467451127679848151888222105600 / 10649035227606805622308395922281
= 1.07685352546...
```
The raw number of largest pools would instead suggest 18/13≈1.3846. Under the leading Hardy–Littlewood prime-tuple asymptotics, the displayed exact ratio also compares the leading conditional coefficients for **48 actual intervening primes**: every summand has the same exponent 48, and the normalizing Euler factors cancel in the comparison. This does not estimate the frequency of *zero* intervening primes, or prove any of these prime placements occur.

## Exact evaluation

Use the cited bitmask replay, replacing its final return inside run with
```js
return [...opts].map(m=>T.filter((x,i)=>!((m>>BigInt(i))&1n)));
```
For each row retain the same argument sets (A, B, the two separate boards, or their union). The following integer sums compute the table. wheel(a,p) returns the unoccupied residues, as in that replay; include all odd primes up to the chosen z here, not just those used to find the optimum.
```js
function mass(sets,pools,P){
 const d=P.reduce((r,p)=>sets.reduce((s,a)=>
   s*BigInt(wheel(a,p).length),r),1n);
 const n=pools.reduce((r,U)=>r+P.reduce((s,p)=>sets.reduce((t,a)=>
   t*BigInt(wheel([...a,...U],p).length),s),1n),0n);
 function gcd(a,b){return b?gcd(b,a%b):a;}
 const g=gcd(n,d);return [n/g,d/g];
}
```
