# A power-level upper sieve for thin rough-triprime collars

In the [A2 annulus model](https://github.com/eliottcassidy2000/math/commit/2ca80f7247eb47219318da52058dc99f19ff2d48), the elementary primorial wheel gives a (log log P)^3 saving. A weighted square sieve reaches polynomial moduli and gives **O_delta(P^(1/6)/(log P)^3)** squarefree prime triprimes, uniformly for all collars [T,T+W] with W≤T^(1/2−delta), 0<delta<1/2. The product window is (P,P+H), H≤2sqrt(P)+1. This only addresses triples whose three factors live in the same thin collar; it does not cover the unbalanced factor ranges.

If one such triple exists, P is asymptotic to T^3 (the bound for an empty collar is trivial). Expanding the product around T shows that different factor sums would force product separation at least T²−O(TW²+W³)>H. Fix their common sum S and let mu=S/3. The product is mu³−mu R²/2+(q1−mu)(q2−mu)(q3−mu), R²=sum_i(q_i−mu)². Thus all such triples lie in an elliptical annulus in the (q1,q2) plane with R² interval length O((H+W³)/T)=O(sqrt(T)) and radius O(W). Its area V is O(sqrt(T)) and its boundary length O(W+1).

For squarefree d made of primes ≥5, let A_d count integer points in that annulus at which d divides q1 q2 (S−q1−q2). For each prime l the bad lines are q1=0, q2=0, q1+q2=S, with union size nu_l=3l−3 or 3l−2. Write nu(d)=product nu_l and g(d)=nu(d)/d². CRT and lattice tiles of side d give
```
A_d = g(d) V + O(nu(d)(W/d+1))
    = g(d) V + O(3^omega(d)(W+d)).
```
The count for each residue class has error O(W/d+1), by placing disjoint squares about the lattice points and counting only squares meeting the two convex boundaries. This costs polynomial, not exponential, in the level.

Here is the weighted square argument with its error made explicit. Put h(l)=g(l)/(1−g(l)), G(D)=sum_(j≤D squarefree, (j,6)=1) h(j), with h extended multiplicatively. Choose weights supported on the same set, with lambda_1=1, by setting y_j=sum_(j|d) lambda_d g(d)=mu_Mobius(j)h(j)/G(D), and invert on divisors. The resulting weights satisfy |lambda_d|≤h(d)/g(d)≪(log D)^3, uniformly in S. For a point whose three factors exceed D and are prime, the divisor sum of lambda is 1. Therefore its count is at most the sum of the squares of all these divisor sums. The main term is V/G(D), since
```
sum_(d,e) lambda_d lambda_e g(lcm(d,e))
  = sum_j y_j²/h(j) = 1/G(D).
```
Here 1/g(gcd(d,e))=sum_(j|gcd(d,e))1/h(j).

For completeness, G(D) ≫ (log D)^3 uniformly. Put z=D^(1/20), and independently include each prime 5≤l≤z with probability g(l). The resulting product j has expected log at most 3 log z+O(1), by Mertens' prime sum, so at least half of its probability is at j≤D for large D. The total unnormalized mass before truncation is product_(5≤l≤z)(1−g(l))^(-1) ≍(log z)^3, since g(l)=3/l+O(l^(-2)) uniformly. The same product comparison also bounds the weights above. The sieve error, summing over d,e≤D with lcm≤D², is O_eta(D^(2+eta)(W+D²)) for any fixed eta>0, by 3^omega(lcm)≪_eta(lcm)^(eta/4) and slightly enlarging the implied constant to absorb log powers. Take D=T^(delta/10) and eta=1; both terms are O_delta(T^(1/2−c_delta)) for some c_delta>0. Dividing ordered triples by six, or just taking their count as an upper bound, proves the claim.

The finite geometry comes from the Eisenstein shell archive. The distinction between residue admissibility and actual perimeter error echoes the chorded Gauss wedge; the named three forbidden lines echo the Pollock local-density product and the Gilbreath growing wheel, but the square weights here use each divisor separately rather than paying for their entire primorial at once.
