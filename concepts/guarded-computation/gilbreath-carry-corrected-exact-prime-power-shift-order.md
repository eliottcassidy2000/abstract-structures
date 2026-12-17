# Exact shift order for arbitrary carry-corrected periods and prime powers

The [aggregate carry identity and binary period bound](https://github.com/eliottcassidy2000/math/blob/c57f4a1d6f19404efdb45d8792e425618859a7e1/research/littlewood-gilbreath-carry-corrected-prime-gap-periods.md) turn periodic corrected depth-d outputs into one linear recurrence on the raw half-gaps. We determine its exact universal period, including arbitrary output period Q and all odd prime powers, not just a sufficient binary bound or the constant-output example.

Let d,Q,k≥1, p prime, write Q=p^u q with p∤q, and let L be the least power of p at least d+p^u. Put f=(X−1)^d(X^Q−1). Then the multiplicative order of X in (Z/p^k)[X]/(f) is exactly
```
T = q L p^(k−1).
```

## Upper bound

Over F_p the irreducible factors of X^q−1 are distinct. The factor X−1 has multiplicity d+p^u in f and the others have multiplicity p^u. Hence f divides X^(qL)−1 modulo p. So in the quotient X^(qL)=1+pA. Raising to each successive pth power increases its congruence precision by at least one, yielding X^T=1. At level one this is sharp: any period needs q as a divisor (from X^q−1), and its p-power part must be at least d+p^u (from X−1). These independent divisibility requirements imply qL.

## Exact lifting: the first new coefficient cannot cancel

For the p-power part, pass to the quotient by the divisor g=(X−1)^d(X^(p^u)−1). Write Y=X−1, D=d+p^u, and work initially mod p². If u=0 then Y^D=0. If u≥1, the relation for Y^D replaces it by p times terms with exponent at least d+p^(u−1). This follows from v_p(binomial(p^u,j))=u−v_p(j) for 0<j<p^u, which itself follows by factoring (p^u/j) binomial(p^u−1,j−1).

In the expansion of (1+Y)^L−1 modulo p², the least exponent with nonzero coefficient is L/p; its coefficient has valuation one. The terms below degree L already having valuation one cannot change this coefficient during reduction, since reducing any degree at least D brings another factor p. The only monic top term Y^L, if u≥1, reduces to p times exponents ≥L−p^u+p^(u−1) > L/p because L>p^u. Any further reduction of those terms makes them zero mod p². If u=0 the top term simply vanishes. Since L/p<D, its nonzero coefficient survives. Therefore X^L=1+pB with B not zero mod p and B lying in the nilpotent ideal (Y) mod p.

For odd p, the binomial theorem gives (1+pB)^p=1+p²B mod p³. For p=2 the first square is 1+4(B+B²), and B+B² is nonzero mod 2 because 1+B is a unit. After that first step, each pth power raises the exact congruence valuation by one. This uses the free coefficient basis of the monic quotient, so a nonzero reduction really detects the leading digit. Thus the order projected to g is L p^(k−1), and the full order is a multiple of this and of q. It also divides T, proving equality.

## From a companion clock to a half-gap tape

Let F be the functional taking the top coefficient of the remainder mod f, and let z_i=F(X^i). This tape has period exactly T: if h(X)=X^t−1 were nonzero mod f with degree of its remainder j, then F(X^(deg f−1−j)h) would be its nonzero leading coefficient (no reduction at that degree). Thus some entry detects a shift by t. This gives a sharp infinite residue tape, not an actual-prime realization.

For finite actual inputs, the equality in the quotient gives a polynomial multiple of f and hence the T-step residue recurrence on the full valid subwindow. With a fully hot binary stencil the band period is P, the least power of two strictly above d. If band plus residue mod p^k uniquely identifies each half-gap, the exact gap tape has period dividing lcm(P,T). This is also the best *universal* period at the abstract level: combine z_i with the hot binomial bit binomial(i,d) mod 2 (which has period exactly P), using two far-separated bands with common spacing divisible by p^k. The bit controls which band, z_i controls the residue. For multiple prime-power marks use the lcm of all the T values and the binary period, provided the combined residues identify each gap. The [primorial and BHP transfer](https://github.com/eliottcassidy2000/math/blob/c57f4a1d6f19404efdb45d8792e425618859a7e1/research/littlewood-gilbreath-carry-corrected-prime-gap-periods.md) then gives logarithmic length of actual runs in this marked class. No theorem here forces the carry correction to be periodic at the Gilbreath apex.

## Three archive transfers
- [Cyclotomic single-shot counterexample](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-1710-tnc-cyclotomic-refuted-resultant-replaces.md): factor-level agreement can miss a leading coefficient; use the first nonvanishing lift rather than just the roots.
- [Two-axis Frobenius packets](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_ghost_two_prime_global_budget_all_characteristics_20261210.md): keep the prime-to-p time and wild p-adic depth separately before taking a common clock.
- [Amplitude coefficient check](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/amplitude_table_check.py): a named coefficient can rigorously detect a cancellation invisible in aggregate; here it is the term at L/p.

Exact replay: 720 monic quotients over three primes.
```js
const mod=(a,m)=>(a%m+m)%m;
const mul=(a,b,m)=>{
 const c=Array(a.length+b.length-1).fill(0);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j],m);
 return c;
};
for(const p of [2,3,5])for(let k=1;k<=3;k++)
for(let d=1;d<=8;d++)for(let Q=1;Q<=10;Q++){
 const m=p**k,D=d+Q;let f=[1],u=1;
 const b=Array(Q+1).fill(0);b[0]=-1;b[Q]=1;
 for(let j=0;j<d;j++)f=mul(f,[-1,1],m);
 f=mul(f,b,m);
 while(Q%(u*p)===0)u*=p;
 let L=1;while(L<d+u)L*=p;
 const want=(Q/u)*L*p**(k-1);
 let v=Array(D).fill(0),t=0;v[0]=1;
 do{
  const c=v.pop();v.unshift(0);
  for(let i=0;i<D;i++)v[i]=mod(v[i]-c*f[i],m);
  if(++t>want)throw Error([p,k,d,Q]);
 }while(v[0]!==1||v.slice(1).some(Boolean));
 if(t!==want)throw Error([p,k,d,Q,t,want]);
}
```
