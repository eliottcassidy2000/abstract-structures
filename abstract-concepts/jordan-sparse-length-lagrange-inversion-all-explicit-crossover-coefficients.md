# Explicit all-order sparse Jordan-bank corrections by Lagrange inversion

2026-12-22. Extends [Euler's recentered correction](https://github.com/eliottcassidy2000/math/blob/954c7e7f09b940ade6cf7c42f18c2f15015c7d6d/research/euler-jordan-sparse-length-recentered-second-correction.md) and [Hardy's truncated-saddle hierarchy](https://github.com/eliottcassidy2000/math/blob/c9e86b1a127f7e20c1224982672910d121630378/research/hardy-jordan-sparse-length-second-lattice-correction.md) by giving every correction coefficient explicitly, with no new implicit saddle solve at each order.

Fix c>=4. Let d→∞, d=o(√n), m=cd, W=cT_d, M=n-W/2, τ0=m/M, z=(τ0 d)^2, V_(2j)=cΣ_(i≤d)i^(2j). Write μ_(2j)=V_(2j)/(m d^(2j)), A_j= -B_(2j) μ_(2j)/[(2j)(2j)!], with B the Bernoulli numbers. Define

    H(t)=1-Σ_(j≥1) 2j A_j t^j.

For every fixed J>=1, uniformly when d=o(n^((2J+2)/(4J+5))),

    a_c(n,d) ~ 2 M^(m-1)/[(m-1)!(d!)^c] exp(m Σ_(j=1)^J g_j z^j),

where the exact coefficient formula is

    g_j = -[t^j] H(t)^(2j+1) / [2j(2j+1)].

The first three are

    g1=A1,
    g2=A2-2A1²,
    g3=A3-8A1 A2+(20/3)A1³.

In particular the third retained term is explicitly

    τ0⁶ [-V6/181440 + V2 V4/(8640m) - 5 V2³/(10368m²)].

Thus after the third crossover established by Hardy there is a fourth at d~u n^(6/13), with relative factor exp(-3749 c^7 u^13/342921600) to the formula stopped at g2. This is not a fitted constant; the first ten limiting coefficients have exact rational values, all negative in that finite list. In general μ_(2j)→1/(2j+1), so g_j tends to the coefficient computed from

    H∞(t)=1+Σ_(r≥1) B_(2r)t^r/[(2r)!(2r+1)]
          = (1/√t) ∫_0^√t (s/2)coth(s/2) ds.

At d~u n^(2j/(4j+1)), the ratio of the formula through j to the formula through j-1 tends to exp(g_j∞ c^(2j+1) u^(4j+1)). This is a nontrivial crossover if the coefficient is nonzero; no all-order nonvanishing claim. The limit toward sqrt(n) is now an explicit series-reversion problem, not an uncontrolled list of saddle shifts.

## Proof

The exact residual coefficient is [q^(n-W)] (1+q^(d+1))∏_(i≤d) (1-q^i)^(-c). Use the weighted geometric saddle local limit proved in the cited sparse analyses. In the sparse sector d=o(√n), τ d→0, the optional prefactor tends to 2 and the saddle variance is ~m/τ². Expand the product logarithm at q=e^(-τ):

    (n-W)τ - cΣ log(1-e^(-τi))
      = Mτ -m log τ -c log(d!) + Σ_(j≥1) ℓ_j V_(2j) τ^(2j),
    ℓ_j=-B_(2j)/[(2j)(2j)!].

With h=τ/τ0, subtract the unperturbed saddle log and divide by m. The remaining exponent is the analytic minimum

    G(z)=h-log h-1 + Σ A_j z^j h^(2j).

The stationarity equation is h-1+Σ 2j A_j z^j h^(2j)=0. Put v=z h², then h=H(v), v=z H(v)^2. The envelope identity at the stationary point gives

    zG'(z)=Σ j A_j v^j=(1-H(v))/2.

By ordinary Lagrange–Bürmann inversion,
[z^j]H(v)=1/j [t^(j-1)]H'(t)H(t)^(2j)
         =1/(2j+1)[t^j]H(t)^(2j+1).
Divide by -2j. This proves the coefficient formula directly, including every induced saddle-location correction. The first three follow by expansion; substituting the limiting power sums gives respectively -1/72, -41/129600, and -3749/342921600.

Uniformity: μ_(2j)∈[0,1], so the Bernoulli series of H has a common positive analytic radius and H(0)=1. The analytic implicit-function theorem has a uniform neighborhood, e.g. choosing a sufficiently small fixed disk with |H-1|≤1/4 and bounded derivative, then applying the contraction v=z H(v)^2. It follows that G(z)-Σ_(j≤J) g_j z^j=O_J(z^(J+1)) uniformly in d. The physical exponent error m z^(J+1) is O(d^(4J+5)/n^(2J+2)), which tends to zero on the stated range. The prefactor becomes the unperturbed Stirling factor with relative error o(1), because h→1, τd→0 and m→∞. This proves the displayed relative asymptotic. The crossover ratios follow from V/(m d^(2j))→1/(2j+1) and z~c² d⁴/n².

## Exact rational replay

The following computes the limiting coefficients directly from Bernoulli recursion and polynomial powering, without saddle numerical fitting.

```js
function gcd(a,b){return b===0n?(a<0n?-a:a):gcd(b,a%b)}
function F(n,d=1n){if(!n)return[0n,1n];if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]);
let fact=[1n];for(let i=1;i<=24;i++)fact[i]=fact[i-1]*BigInt(i);let bin=(n,k)=>fact[n]/fact[k]/fact[n-k];let B=[F(1n)];
for(let n=1;n<=20;n++){let s=F(0n);for(let j=0;j<n;j++)s=add(s,mul(F(bin(n+1,j)),B[j]));B.push(mul(s,F(-1n,BigInt(n+1))))}
let H=[F(1n)];for(let j=1;j<=10;j++)H.push(mul(B[2*j],F(1n,fact[2*j]*BigInt(2*j+1))));
let ans=[];for(let r=1;r<=10;r++){let p=[F(1n),...Array(r).fill(F(0n))];for(let j=0;j<2*r+1;j++){let q=Array(r+1).fill(F(0n));for(let a=0;a<=r;a++)for(let b=0;b<=a;b++)q[a]=add(q[a],mul(p[b],H[a-b]));p=q}let z=mul(p[r],F(-1n,BigInt(2*r*(2*r+1))));ans.push(z.map(String).join("/"))}
if(ans.slice(0,4).join()!=="-1/72,-41/129600,-3749/342921600,-185201/411505920000")throw Error("crossover");
if(ans.some(x=>!x.startsWith("-")))throw Error("finite sign");
text(ans);
```

At finite n=100000, the exact integer coefficient/full geometric saddle ratio is 1.00012235 for d=100 and 1.00005984 for d=140 (c=4). As expected the sparse expansion converges much more slowly there since τd is 0.447 or 1.004 and the optional prefactor 2 is not yet close. These examples check the actual coefficient rather than falsely treating a sparse asymptotic as uniformly accurate in finite interior examples.

Three fresh archival mechanisms:
- [July stable knot mixture curvature measure](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/knot-stable-mixture-curvature-measure-atlas-opus-20260724.md) separates a whole curvature profile from two endpoint moments. The saddle correction is likewise a full analytic profile; its first few Bernoulli moments alone do not determine the general coefficient.
- [August anchored product-Gamma/Jucys–Murphy boundary](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/arbitrary-anchored-product-gamma-n6-jucys-murphy-boundary-codex-20260802.md) shows a definite next layer needs several power statistics rather than just the transposition sum. Here each correction polynomial combines several even power sums; the exact g2 involves V4 and V2², g3 involves V6,V2 V4 and V2³.
- [July Lagrange deformation and displacement staircase](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/four-wild-constructs-lagrange-deformation-staircase-partitions-opus-S408.md) defines an unrelated parameterized extremal staircase and tracks its deformation. Here the forced Jordan staircase is subtracted first and Lagrange series inversion actually solves the remaining saddle deformation at each order; no LRC implication.

Scope: marked Jordan bank coefficient asymptotics, not A000568 itself or the interacting two-read regime.
