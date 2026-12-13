# Two prescribed square contacts with rank and nonedges retained

Start with the [seeded forest compiler](https://github.com/eliottcassidy2000/abstract-structures/commit/c29be59bf9b29b720e957b29d6b67fbf41ccc690) and the [two-port contraction card](https://github.com/eliottcassidy2000/abstract-structures/blob/649bd118fda70aa9f04a5eb55f52fdf357070266/concepts/square-sum-endpoints/metagraph-contraction-ports.md). Fixing an integral scale before requesting two contacts gives a finite divisor list. Changing the order of operations avoids that restriction: choose the label on a rational conic, enforce nonedges locally, and clear one common square denominator at the end.

**Theorem.** Every finite 2-degenerate graph has distinct positive integer labels realizing any prescribed vertex rank order, with an edge exactly when the corresponding sum is a square. More generally any already realized core can be extended whenever there is an insertion order in which each new vertex has at most two older neighbors. Choose the new ranks anywhere consistent with the ordering of the core. The final rescaling multiplies core labels by one common integer square. This gives no polynomial height estimate.

For the two-neighbor step, suppose the exact prescribed neighbors are distinct positive rational numbers a,b; put D=b−a. Set
    
    x=((D/t−t)/2)^2−a,     x+b=((D/t+t)/2)^2.
    
For a nonneighbor c distinct from a,b, we have 4t²(x+c)=F_c(t), with

    F_c(t)=t⁴ + [4(c−a)−2D] t² + D².

The discriminant in t² is 16(c−a)(c−b), nonzero. The constant term is also nonzero, so the quartic in t is squarefree in characteristic zero. After clearing denominators, Schur's theorem gives infinitely many primes dividing some integral value of F_c; exclude the primes dividing the denominators, discriminant, constant term, or 2. Thus we may choose a different prime p_c for each c and a simple nonzero root of F_c mod p_c. Choose any lift mod p_c² other than the unique one where the quartic vanishes mod p_c². Fixing that residue for t forces x+c to have odd p_c-adic valuation, so x+c is not a rational square.

On the real branch t>sqrt(|D|), (D/t−t)^2/4 is continuous strictly increasing from 0 to infinity. The required positive open interval for the new rank therefore has a real open preimage. A rational t simultaneously meets that open interval and all the congruences: combine them for t modulo M by CRT, take large denominators q≡1 mod M, and take a numerator in the required residue modulo M lying in q times the real interval. Thus a two-contact insertion remains possible in *every* positive rank interval.

For one prescribed neighbor a, use x=t²−a and the same argument applied to t²+c−a at each nonneighbor c. This polynomial has simple roots outside a finite bad-prime set and the real positive branch covers all positive x. For no prescribed contact use x=t, with the linear polynomials t+c. Iteration is possible because the labels have strict inequalities and every desired rank position leaves an open interval (take a finite subinterval for an unbounded position). If L is a common denominator of all labels at the end, multiplying by L² makes them integral and preserves both squares and nonsquares.

Reference for the elementary prime-divisor step: [Schur's theorem in Murty's prime-progressions paper](https://projecteuclid.org/journals/functiones-et-approximatio-commentarii-mathematici/volume-35/issue-none/Primes-in-Certain-Arithmetic-Progressions/10.7169/facm/1229442627.pdf#page=3). It also follows directly: for an integer polynomial G with G(0)=A≠0, if all prime divisors of values were in a finite list with product M, then G(AMk)/A is an integer congruent to 1 modulo M, contradicting its unbounded absolute values.

**Scope.** This covers cycles, cacti and every partial 2-tree, with arbitrary prescribed ranks. It preserves selected edge/nonedge relations, not distinctness of all square-root colors (which can separately be enforced by excluding finitely many values of the nonconstant parameter, including x+a=x+b being impossible). Three older neighbors would impose a third square condition on the same conic, generally yielding a genus-one problem, so this proof cannot simply take a third root condition as a new free congruence. It does not solve the consecutive square-sum Hamilton problem or furnish graceful ranks.
