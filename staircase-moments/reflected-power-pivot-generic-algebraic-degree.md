# The reflected power pivot usually has full algebraic degree

**Result.** Fix an integer exponent k≥3 and grow the adjacent lengths n+1 and n. The unique positive real normalized balance point has algebraic degree **k for odd k and k−1 for even k**, for a density-one set of n. The result describes the exact nonrational pivot, not a new proof of the already-known rational obstruction. The [Felten–Müller–Stach theorem](https://ems.press/content/serial-article-files/45539?nt=1#page=2) rules out every positive integer balance at these exponents, and monicity extends it to a rational stride. The [recent reflected staircase analysis](https://github.com/eliottcassidy2000/math/blob/389c31b39c32e4b436c784b2e8b711db02351918/research/reflected_power_staircase_and_tournament_parity_seam.md) gives the real-root asymptotic; here a local valuation reads its degree instead.

Let N=n(n+1) and take signed offsets −n,…,0 on the longer side and 1,…,n on the shorter. The balance polynomial is
    D_(k,n)(X)=X^k−2 Σ_(t≤k, t odd) binom(k,t) S_t(n) X^(k−t),
where S_t(n)=Σ_(j=1)^n j^t. For even k strip the obvious factor X, which corresponds to exact antisymmetry about the zero pivot. Put m=k for odd k and m=k−1 for even k. In either case the monic polynomial after stripping has odd degree m and its largest negative coefficient in degree m−1 is −kN. Its constant is −2 binom(k,m) S_m(n). There is a unique positive root because dividing by X^(m−1) makes the equation X=kN+Σ positive inverse powers, with the left side increasing and the right side decreasing. It exceeds n, so every actual entry at that pivot is positive. A negative pivot is impossible: substituting X=−Y, Y>0, makes all terms share one sign in the original expression after expansion. Thus the only rational zero crossing is the removed even symmetry point X=0.

## One prime certifies full degree

Choose a prime p>k+1 with v_p(N)=1 and p not dividing the numerator of B_(m−1), the indicated Bernoulli number. For every odd 3≤t≤m the sum-of-powers polynomial is p-integral, and its beginning at n=0 is
    S_t(n)= (t/2) B_(t−1) n² + O(n³).
Indeed the Bernoulli expansion has no linear term because B_t=0 for odd t≥3; its quadratic term is the displayed Bernoulli coefficient. The coefficients are p-integral since the Bernoulli recurrence divides only by integers up to t+1, all prime to p. Also S_t(−n−1)=S_t(n) for odd t: both polynomials vanish at zero and have the same first difference n^t. Consequently if p divides n+1 instead of n, use −n−1 as the local argument. We obtain v_p(S_t)≥2 for all these t, with equality for t=m.

In the stripped polynomial the coefficient of degree m−1 therefore has valuation one, the constant has valuation two, and every other coefficient has valuation at least two or is zero. Every root in an algebraic closure of Q_p has valuation 2/m. To see it directly, if a candidate root has nonpositive valuation the monic term is the unique minimum. If its valuation is v>0, every interior term is strictly above min(mv,2): for the m−1 term use 1+(m−1)v and m≥3; all others have valuation at least 2+jv for positive degree j. Cancellation then requires mv=2. Any monic factor over Q_p would have constant valuation 2r/m for its degree r, an integer; since m is odd, this forces m|r. The polynomial is irreducible over Q_p and hence over Q. In fact the positive pivot's local extension has ramification index m and residue degree one, since the denominator of its valuation already forces index divisible by m.

## Density-one consequence

At fixed k the permitted primes exclude only finitely many; B_(m−1) is a nonzero rational. For any finite set of remaining primes the density of integers n with none satisfying v_p(n)=1 is exactly Π_p(1−1/p+1/p²) by CRT modulo the product of p². These products tend to zero as the set grows, by divergence of the reciprocal prime sum. Using divisors of n alone therefore suffices for the density-one claim; using n+1 adds more widths but is not needed for density. This is not a uniform density claim when k grows with n, or a claim that there are no factorable exceptions.

Examples: k=3,n=5,p=5 gives X³−90X²−450; k=4,n=7,p=7 gives the stripped polynomial X³−224X²−6272. Both force a totally ramified cubic pivot despite their different exponents. No claim about freely selected power-sum rungs is made.

## Exact replay of the valuation pattern

```js
const text=console.log;
const bin=(n,j)=>{let a=1n;for(let i=1;i<=j;i++)a=a*BigInt(n-i+1)/BigInt(i);return a;};
const S=(n,j)=>{let a=0n;for(let i=1;i<=n;i++)a+=BigInt(i)**BigInt(j);return a;};
const val=(a,p)=>{p=BigInt(p);let j=0;for(;a%p===0n;a/=p)j++;return j;};
let tested=0;
for(const [k,p] of [[3,5],[4,7],[5,7],[6,11],[7,11],[8,11],[9,11],[10,13],[11,13],[12,17],[13,17],[14,17],[15,17],[16,19]])for(const n of [p-1,p,2*p-1,2*p]){
 const m=k%2?k:k-1, a=[];
 for(let j=1;j<=m;j+=2)a.push([j,val(2n*bin(k,j)*S(n,j),p)]);
 if(a[0][1]!==1||a.at(-1)[1]!==2||a.slice(1).some(x=>x[1]<2))throw Error(JSON.stringify({k,p,n,a}));
 tested++;
}
text(tested);
```
