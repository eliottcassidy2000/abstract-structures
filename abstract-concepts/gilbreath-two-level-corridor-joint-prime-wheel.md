# Joint prime wheels bound even nonperiodic finite-level corridors

For N increasing candidate sites in a corridor
```
u_i = 2(Ai + b_i),    0<=i<N,    b_i in B,    |B|=r,
```
let q_1,…,q_r be the first r odd primes not dividing A. If the sites are admissible for every odd prime, then
```
N < q_1 q_2 ... q_r.
```
This makes no periodicity assumption on the levels b_i and uses no plateau-depth hypothesis. In particular every fully admissible two-level corridor has a depth-independent (O((log A)^2)) length bound, while the fixed binomial rails have a stronger [linear-in-log bound at even depth](https://github.com/eliottcassidy2000/abstract-structures/blob/4c4de68f4967111587eca54fcbaac3b2b848872d/abstract-concepts/gilbreath-binary-site-prime-wheel-exact-height-divisor.md). An actual prime block satisfies the same corridor bound whenever all its primes exceed the guard primes q_i. This is not a claim every prime block lies in such a corridor.

## Assign one prime to block each available level

If the wheel for q_j omits residue h_j, each fixed level b forbids exactly one index residue, given by 2(Ai+b)=h_j modulo q_j. Assign a different prime q_j to each b. CRT produces one index class modulo M=product q_j which simultaneously forbids all the choices in B. Any M consecutive indices contain it, proving the inequality.

If the r levels are pairwise distinct modulo each q_j, the r! bijections from levels to primes furnish r! distinct blocked index classes. This improves the bound to N≤M−r! under that extra hypothesis: even if every blocked class is placed as late as possible in one period, the first occurs by M−r!.

All but at most r−1 of the odd primes up to N^(1/r) must divide A. Thus, for fixed r, the classical [prime number theorem](https://academic.csuohio.edu/soprunov-ivan/wp-content/uploads/sites/93/2023/02/primes.pdf#page=1) gives log A≥(1−o(1))N^(1/r) for an admissible corridor as N→∞. This estimate is uniform in the order of the levels and their magnitudes. Bounded *increments* do not imply a bounded number of site levels; the bound requires the stated common linear trend.

## Exact joint ceiling for two wheels

Take B={0,c}, c>0, and odd distinct primes p,q not dividing Ac. Set t_p=c/A mod p and t_q=c/A mod q. In the normalized p-wheel i+t_p S_i, choose an omitted residue r_p, where S_i=b_i/c is either zero or one. Thus i=r_p forces S_i=1, and i=r_p−t_p forces S_i=0. The q-wheel gives the analogous rules. The only conflicts are the two CRT classes
```
i : (r_p,       r_q−t_q)
j : (r_p−t_p,   r_q).
```
Let M=pq and let D in {1,…,M−1} be their difference j−i, the unique CRT lift of (−t_p,+t_q). Choosing the omitted residues freely translates the two conflicts together. The sharp maximum number of initial sites is therefore
```
H_(p,q)(A,c) = M−1−min(D,M−D).
```
Indeed the two forbidden positions must both lie before M, at separation D or M−D, and placing the final one at M−1 with the shorter separation attains the bound. Before that first conflict, choose the forced binary level where prescribed and any level elsewhere. If A is adjustable, CRT allows D=1, so the exact two-wheel maximum is M−2. If one of p,q divides c while not dividing A, that single wheel alone excludes a length above that prime; the displayed sharp formula assumes both t values nonzero.

For example p=3,q=5,c=1,A=11 has D=1. The 13-site word `0100100101100` misses residues 1 and 4 respectively in the normalized two wheels, yet no 14-site binary word can pass both with any invertible A. An exhaustive check of 428 local multiplier pairs across small primes matched the formula. This witness concerns those two wheels only; it is not asserted to be a constant folded row or a prime block.

The reason separate budgets do not multiply is analogous to the [balanced Witt orbit-product note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/de0d3455803d4d6e83d5c8b4ef0317011fc61f8c/sources/witt-weight115-orbit-product-balanced-chart-budget.md): site choices have to be common across charts, and the marked attachment changes the bound. No algebraic equivalence is implied.
