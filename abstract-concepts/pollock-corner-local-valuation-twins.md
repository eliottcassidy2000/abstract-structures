# A repairable and an impossible Pollock shell with the same local valuation laws

Compare [Euler's outermost distinct nonzero corner](https://github.com/eliottcassidy2000/math/blob/71693cb93e65b897cb40887a11415d9b12801cc6/research/euler-pollock-linear-corner-fence-distinct-terms.md) and [Hadamard's represented but forbidden shell](https://github.com/eliottcassidy2000/math/blob/06fae1c1da124037db41f4cfb27ad6a28af44825/research/pollock-near-ceiling-integral-shell-deep-split-obstructions.md):
- Good Q_g(a)=28a²−44a+28, represented strictly by x=a−4, y=3a−2, with four distinct nonzero terms for a≥5.
- Bad Q_b(a)=28a²−24a+48, represented by x=a+6, y=3a−2, but no strictly positive representation in the chart for a≥12.

On odd centers these shells have **identical joint distributions of the entire finite vector of truncated prime valuations**, for every finite prime-power bank. Use the uniform measure on center classes modulo the bank modulus together with parity. Each class has arbitrarily large positive lifts. The paired centers generally differ.

## Local dictionary

Write f=Q_g/4 and g=Q_b/4. Complete squares:
```
28f(a)=(14a−11)²+75
28g(a)=(14a−6)²+300.
```
For every odd p≠7 the affine bijection b=(7a+8)/14 over Z/p^k satisfies g(a)=4f(b), so all valuations agree, including at ramified or exceptional p=3,5. At 7 both f and g reduce to invertible affine maps mod 7, with derivative a unit everywhere. Thus each maps Z/7^k bijectively to itself by digit lifting. Pair input residues by their common output to preserve each valuation. At 2 both norms have valuation exactly two on odd centers. CRT joins these witnesses, not just their individual counts.

The common local read also has a short explicit description:
- v₂=2.
- v₃ is 0 or 1, with probability 1/3 for 1: evaluate f at a=1 mod 3 to see f≡3 mod 9.
- v₅ is 0 or 2, with probability 1/5 for 2: if 5|14a−11, the residual factor after 25 is t²+3, never 0 mod 5.
- Every other nonsplit prime is absent. For a split prime p other than 7, the tail Pr(v_p≥k)=2/p^k for k≥1, by two simple roots of the completed square. At 7 the tail is 1/7^k.
- These are independent over any finite set of places by CRT.

This is not a same-center statement, nor equality of the actual integer norms. It sharpens the divisibility-floor obstruction: even the **full CRT frequency law of exact finite valuation patterns**, preserving the pole at 7 and the exceptional square at 5, does not recognize the positive shell. The Archimedean location relative to the discrete corner steps is genuinely additional data.

```js
for(const [p,k] of [[3,3],[5,3],[7,3],[11,2],[13,2],[19,2]]){
 const n=p**k,A=new Array(k+1).fill(0),B=[...A];
 function v(z){let e=0;while(e<k&&z%p===0){e++;z/=p;}return e;}
 for(let a=0;a<n;a++){A[v(7*a*a-11*a+7)]++;B[v(7*a*a-6*a+12)]++;}
 if(String(A)!==String(B))throw Error(p);
}
```

## The named center reverses the conclusion

The twin valuations are maximally anti-aligned at a shared center, not identical there. Indeed g(a)−f(a)=5(a+1). A common prime p≠5 would force a=−1 mod p, then f(−1)=25 forces p=5, a contradiction. At 5 they have identical valuations: both are 2 for a≡−1 mod 5, both zero otherwise. Consequently
```
gcd(Q_g(a),Q_b(a)) = 100 if a≡−1 mod 5, and 4 otherwise.
```
This holds at even as well as odd centers, although their 2-adic laws need not agree on even centers.

For a precise inference test, choose the label g or b fairly and pick a uniform odd center modulo a finite odd prime-power bank together with parity. If the observer sees only the norm valuations, the identical marginal laws give exact optimal accuracy 1/2. If the observer also sees the center's digits, every coordinate with a positive valuation at p≠5 can distinguish the two candidates and the only ambiguous centers are those at which neither norm is divisible at each such p. The optimal accuracy is therefore
```
1 − (1/2) ∏_{p in the bank, p≠5} (1 − 2ρ_p),
ρ₃=1/3, ρ₇=1/7, ρ_p=2/p at other split primes, and ρ_p=0 at remaining primes.
```
Here the precise test is whether the two candidates' valuation vectors differ at that **known** center, not just whether the observed vector has a positive digit. If only one candidate is divisible, observing a zero distinguishes them just as well. Reading more powers of the same prime does not improve this accuracy. Every factor is positive, so no finite bank gives worst-case identification even after preserving the named center. This name-versus-law distinction is the same one that makes a CRT mixed-hole count insufficient for the identity of the surviving holes; it does not identify the two mathematical problems.
