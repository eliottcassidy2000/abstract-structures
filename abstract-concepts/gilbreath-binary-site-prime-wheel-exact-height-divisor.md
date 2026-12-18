# Exact prime divisors of the height shift on a binary-site plateau

For a fixed nonconstant binary word S of period P a power of two, consider N candidate prime sites
```
u_i = 2Ai + 2c(S_i−S_0),   0<=i<N,   A>c>0.
```
These are the [binary-site Gilbreath plateau rails](https://github.com/eliottcassidy2000/abstract-structures/blob/9d12c24070e4871a2ddaf1f9ad8a4d94b002af45/abstract-concepts/gilbreath-all-depth-binary-site-plateaus-prime-wheel.md). Here we determine exactly which odd primes **must** divide the common shift A, and show that no extra divisor p≤N is forced jointly. This strengthens the single-phase bound, which saw only primes up to about N/P. The first-hit idea is a different instance of keeping residue addresses before counting, as in the [cyclic hole-cover transfer](https://github.com/eliottcassidy2000/math/blob/2e7b6f08d531aaabb65f2024c0d742569c84b89c/research/gilbreath-multiple-copy-cyclic-hole-cover-and-transfer.md).

## The local formula

At an odd prime p not dividing c, assume A is invertible. After scaling and translating, the sites have residues i+t S_i, where t=c/A can be any nonzero residue. To keep a residue r absent, the binary zero sites must avoid index class r, and the binary one sites must avoid index class s=r−t. In particular **r≠s**. Write
```
F_b(r) = min { i>=0 : i=r mod p and S_i=b }.
H_p = max_(r≠s) min(F_0(r),F_1(s)).
```
All F are finite: step p permutes the P phases. The sharp number of sites with A invertible is H_p (site indices start at zero, so first hit at H_p allows exactly H_p sites). This also covers small primes with the distinctness check in place. If p divides c, the invertible-A ceiling is p. If A is divisible by p, the offsets always visit at most two residues.

Thus define M_N to be the product of the odd primes whose ceiling is strictly below N. Every admissible A is divisible by M_N. Conversely impose A≡0 at those primes and a successful invertible A at every other odd p≤N. CRT supplies a simultaneous positive shift A>c, and larger primes need no constraints. This realizes precisely the required divisors among primes ≤N. It does **not** say that the least positive A is M_N: the other congruences can still enlarge it.

## The sharp large-prime and asymptotic price

For p≥P, write R_b(a) for the longest cyclic run of b along step a=p mod P on S. Every phase occurs among r=0,…,p−1. In computing the maximum of F_0, the largest run of ones beats every shorter run, since the starting residue is less than p; and similarly F_1 uses the longest zero run. These two maximizing residues automatically differ because their starting symbols are opposite. Thus for p≥P not dividing c the exact ceiling is
```
H_p = min(p R_1(a)+rho_1(p), p R_0(a)+rho_0(p)),
```
where rho_b(p) is the greatest r<p whose phase starts a longest b-run. In particular rho_b belongs to [p−P,p−1]. Write K(a)=1+min(R_0(a),R_1(a)); then H_p=p K(a)+O(P), with error at most P. By the [fixed-modulus prime number theorem in arithmetic progressions](https://academic.csuohio.edu/soprunov-ivan/wp-content/uploads/sites/93/2023/02/primes.pdf#page=1), for fixed S and c,
```
log M_N = N/phi(P) * sum_(a odd mod P) 1/K(a) + o(N).
```
Indeed the forced primes in each residue class are those up to N/K(a) apart from a bounded window, and the primes dividing c and the small p<P change at most a fixed term.

For the explicit binomial site word at **every even depth d≥2**, the ones occur only at odd indices (d+1 is odd). Every odd step has R_1=1 and R_0≥2: the ones have density at most 1/4, since d+1 has at least two set bits. Hence the exact ceiling is p+rho_1(p), and log M_N=(1/2+o(1))N, rather than the single-phase lower coefficient 1/P. At depth two, for example, p=11 gives 18 sites and p=13 gives 24. At depth three, the binomial word’s four phase classes have K=5,3,3,5, giving coefficient 4/15, not 1/2.

The first-hit formula and the even-depth specialization were replayed by direct residue coverage for 288 pairs (depths 2–13 and each odd prime through 97). This is a precise height obstruction for one family; it is not a uniform raw-gap bound for all actual Gilbreath plateaus.
